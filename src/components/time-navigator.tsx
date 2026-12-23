"use client";

import { ArrowRight, FastForward, Gauge, Pause, Play, Rewind, StepBack, StepForward, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { disableSound, enableSound, tick } from "@/lib/tick";

export interface NavigatorDecade {
  slug: string;
  startYear: number;
  title: string;
  mood: string;
  accent: string;
}

interface YearContext {
  w: string[];
  n: string | null;
  a: string | null;
  t: string | null;
}

interface Props {
  min: number;
  max: number;
  initial: number;
  /** One headline per year, available immediately; fuller context loads after first paint. */
  headlines: Record<number, string>;
  decades: NavigatorDecade[];
  /** Server-rendered hero copy shown above the context panel. */
  children?: ReactNode;
}

/* ── Dial geometry ──────────────────────────────────────────────────────────
   A 600-unit square. The scale sweeps 300° clockwise from lower-left to
   lower-right, leaving the bottom of the dial clear. */
const C = 300;
const SWEEP_START = -150;
const SWEEP = 300;
/** Years per second at each speed setting. */
const SPEEDS = [
  { label: "Slow", perSecond: 2 },
  { label: "Steady", perSecond: 5 },
  { label: "Fast", perSecond: 12 },
] as const;

function polar(angle: number, r: number): [number, number] {
  const rad = (angle * Math.PI) / 180;
  return [C + r * Math.sin(rad), C - r * Math.cos(rad)];
}

function arcPath(from: number, to: number, r: number) {
  const [x1, y1] = polar(from, r);
  const [x2, y2] = polar(to, r);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/**
 * The CHRONOS Time Navigator: a chronometer-like instrument for moving through
 * the years the archive covers. The hand can be dragged or tapped into place,
 * driven from the keyboard, run continuously backwards or forwards, or set by
 * typing a year. Context for the chosen year comes from the year collection.
 */
export function TimeNavigator({ min, max, initial, headlines, decades, children }: Props) {
  const [year, setYearState] = useState(initial);
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);
  const [lastDirection, setLastDirection] = useState<-1 | 1>(1);
  const [speed, setSpeed] = useState(1);
  const [sound, setSound] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hasTravelled, setHasTravelled] = useState(false);
  const [context, setContext] = useState<Record<number, YearContext> | null>(null);
  const [entry, setEntry] = useState("");
  const [entryError, setEntryError] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const yearRef = useRef(initial);
  const entryId = useId();
  const errorId = useId();
  const gradId = useId();

  const angleOf = useCallback((y: number) => SWEEP_START + ((y - min) / (max - min)) * SWEEP, [min, max]);

  /** Every change of year goes through here, so boundaries and ticks are handled once. */
  const setYear = useCallback(
    (next: number) => {
      const clamped = Math.min(max, Math.max(min, Math.round(next)));
      const prev = yearRef.current;
      if (clamped === prev) return;
      yearRef.current = clamped;
      setYearState(clamped);
      if (Math.floor(prev / 100) !== Math.floor(clamped / 100)) tick("century");
      else if (Math.floor(prev / 10) !== Math.floor(clamped / 10)) tick("decade");
      else tick("year");
    },
    [min, max],
  );

  // Fuller context is a static JSON file fetched once, after the page is interactive.
  useEffect(() => {
    let live = true;
    fetch("/data/year-context.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (live && data) setContext(data);
      })
      .catch(() => {
        /* The headline alone is shown if this fails. */
      });
    return () => {
      live = false;
    };
  }, []);

  // Continuous travel.
  useEffect(() => {
    if (direction === 0) return;
    const id = window.setInterval(() => {
      const next = yearRef.current + direction;
      if (next < min || next > max) {
        setDirection(0);
        return;
      }
      setYear(next);
    }, 1000 / SPEEDS[speed].perSecond);
    return () => window.clearInterval(id);
  }, [direction, speed, min, max, setYear]);

  const travel = (dir: -1 | 1) => {
    setLastDirection(dir);
    setHasTravelled(true);
    setDirection((current) => (current === dir ? 0 : dir));
  };
  const step = (delta: number) => {
    setDirection(0);
    setYear(yearRef.current + delta);
  };

  // ── Pointer: drag the hand, or tap anywhere on the scale ──
  const yearFromPointer = (e: PointerEvent) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    let angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
    if (Math.abs(angle) > 150) {
      // In the gap at the bottom: stay at whichever end the hand is nearer, so it never jumps across.
      angle = yearRef.current > (min + max) / 2 ? 150 : -150;
    }
    return min + ((angle - SWEEP_START) / SWEEP) * (max - min);
  };
  const onPointerDown = (e: PointerEvent<SVGGElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDirection(0);
    const y = yearFromPointer(e);
    if (y !== null) setYear(y);
  };
  const onPointerMove = (e: PointerEvent<SVGGElement>) => {
    if (!dragging.current) return;
    const y = yearFromPointer(e);
    if (y !== null) setYear(y);
  };
  const endDrag = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const moves: Record<string, number> = {
      ArrowRight: 1,
      ArrowUp: 1,
      ArrowLeft: -1,
      ArrowDown: -1,
      PageUp: 10,
      PageDown: -10,
    };
    if (e.key in moves) {
      e.preventDefault();
      step(moves[e.key]);
    } else if (e.key === "Home") {
      e.preventDefault();
      step(min - yearRef.current);
    } else if (e.key === "End") {
      e.preventDefault();
      step(max - yearRef.current);
    }
  };

  const submitEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(entry.trim());
    if (!/^\d{4}$/.test(entry.trim()) || value < min || value > max) {
      setEntryError(`Enter a year from ${min} to ${max}.`);
      return;
    }
    setEntryError(null);
    setEntry("");
    step(value - yearRef.current);
  };

  const toggleSound = () => {
    if (sound) {
      disableSound();
      setSound(false);
    } else if (enableSound()) {
      setSound(true);
    }
  };

  const decade = decades.find((d) => year >= d.startYear && year <= d.startYear + 9);
  const accent = decade?.accent ?? "#c9a55c";
  const angle = angleOf(year);
  const ctx = context?.[year];
  const world = ctx?.w ?? (headlines[year] ? [headlines[year]] : []);
  const yearsBack = max - year;
  const playing = direction !== 0;

  const years: number[] = [];
  for (let y = min; y <= max; y++) years.push(y);

  return (
    <div className="grid w-full gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,35rem)] lg:grid-rows-[auto_1fr] lg:gap-y-10 xl:gap-x-20">
      {/* ── Copy ── */}
      <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">{children}</div>

      {/* ── Context for the chosen year ── */}
      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <div className="border-l pl-6 transition-colors duration-500" style={{ borderColor: accent }} data-testid="navigator-context">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted">
            Year <span className="tabular-nums text-parchment">{year}</span>
            {decade && (
              <>
                {" · "}
                <span style={{ color: accent }}>
                  The {decade.slug}: {decade.title}
                </span>
              </>
            )}
          </p>
          {/* Announced only when travel is paused, so screen readers are not flooded. */}
          <div aria-live={playing ? "off" : "polite"} className="mt-4 min-h-[9.5rem]">
            {world.length > 0 ? (
              <ul className="space-y-2.5">
                {world.map((line, i) => (
                  <li
                    key={`${year}-${i}`}
                    className={`nav-context-line text-pretty leading-snug ${
                      i === 0 ? "font-serif text-xl text-parchment md:text-[1.45rem]" : "text-[0.95rem] text-parchment/75"
                    }`}
                  >
                    {line}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-serif text-xl text-parchment/80">The archive has no entry for {year} yet.</p>
            )}
            {ctx && (ctx.n || ctx.a) && (
              <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                {ctx.n && (
                  <div>
                    <dt className="text-[0.66rem] font-medium uppercase tracking-[0.2em] text-gold">
                      {year < 1914 ? "The territories that became Nigeria" : "Nigeria"}
                    </dt>
                    <dd className="mt-1 leading-snug text-parchment/80">{ctx.n}</dd>
                  </div>
                )}
                {ctx.a && (
                  <div>
                    <dt className="text-[0.66rem] font-medium uppercase tracking-[0.2em] text-gold">Across Africa</dt>
                    <dd className="mt-1 leading-snug text-parchment/80">{ctx.a}</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href={`/time-machine/${year}`} className="btn btn-primary" data-testid="navigator-explore">
            Explore {year} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {decade && (
            <Link href={`/decades/${decade.slug}`} className="btn btn-ghost">
              Enter the {decade.slug}
            </Link>
          )}
        </div>
        <p className="mt-5 max-w-md text-xs leading-relaxed text-dim">
          The navigator covers {min}–{max}. Each year holds a selective snapshot drawn from the archive, not a complete
          record.
        </p>
      </div>

      {/* ── The instrument ── */}
      <div className="row-start-2 mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
        <div className="navigator-shell relative">
          <svg
            ref={svgRef}
            viewBox="0 0 600 600"
            className="block w-full select-none"
            style={{ ["--nav-accent" as string]: accent }}
            aria-hidden={false}
          >
            <defs>
              <radialGradient id={`${gradId}-face`} cx="50%" cy="42%" r="62%">
                <stop offset="0%" stopColor="#201e1b" />
                <stop offset="62%" stopColor="#121211" />
                <stop offset="100%" stopColor="#09090a" />
              </radialGradient>
              <linearGradient id={`${gradId}-bezel`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e3c98b" />
                <stop offset="38%" stopColor="#8f733a" />
                <stop offset="62%" stopColor="#c9a55c" />
                <stop offset="100%" stopColor="#5d4a25" />
              </linearGradient>
              <radialGradient id={`${gradId}-well`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0b0b0b" />
                <stop offset="100%" stopColor="#161514" />
              </radialGradient>
            </defs>

            {/* Case and face */}
            <circle cx={C} cy={C} r="296" fill="#060606" />
            <circle cx={C} cy={C} r="292" fill="none" stroke={`url(#${gradId}-bezel)`} strokeWidth="5" />
            <circle cx={C} cy={C} r="284" fill={`url(#${gradId}-face)`} />
            <circle cx={C} cy={C} r="284" fill="none" stroke="#000" strokeOpacity="0.6" strokeWidth="2" />
            <circle cx={C} cy={C} r="276" fill="none" stroke="#c9a55c" strokeOpacity="0.22" strokeWidth="0.75" />

            {/* How far back from the edge of the archive the visitor has travelled */}
            {year < max && (
              <path d={arcPath(angle, 150, 270)} fill="none" stroke="#b9764f" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
            )}

            {/* The decade the hand is in */}
            {decade && (
              <path
                key={decade.slug}
                className="nav-decade-arc"
                d={arcPath(angleOf(decade.startYear), angleOf(Math.min(decade.startYear + 10, max)), 262)}
                fill="none"
                stroke={accent}
                strokeWidth="5"
              />
            )}

            {/* Graduations: one per year, longer every five, gold every decade */}
            {years.map((y) => {
              const a = angleOf(y);
              const isDecade = y % 10 === 0;
              const isFive = y % 5 === 0;
              const [x1, y1] = polar(a, 256);
              const [x2, y2] = polar(a, isDecade ? 232 : isFive ? 243 : 248);
              return (
                <line
                  key={y}
                  x1={x1.toFixed(2)}
                  y1={y1.toFixed(2)}
                  x2={x2.toFixed(2)}
                  y2={y2.toFixed(2)}
                  stroke={isDecade ? "#e3c98b" : "#ede5d5"}
                  strokeOpacity={isDecade ? 0.95 : isFive ? 0.5 : 0.26}
                  strokeWidth={isDecade ? 2 : 1}
                />
              );
            })}
            {decades.map((d) => {
              const [x, y] = polar(angleOf(d.startYear), 210);
              const active = decade?.slug === d.slug;
              return (
                <text
                  key={d.slug}
                  x={x.toFixed(2)}
                  y={y.toFixed(2)}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-sans"
                  fontSize="15"
                  letterSpacing="0.5"
                  fill={active ? accent : "#aaa193"}
                  fontWeight={active ? 600 : 400}
                  style={{ transition: "fill .4s" }}
                >
                  {d.startYear}
                </text>
              );
            })}
            {/* Century marks */}
            {[1900, 2000].filter((y) => y >= min && y <= max).map((y) => {
              const [x, yy] = polar(angleOf(y), 270);
              return <rect key={y} x={x - 4.5} y={yy - 4.5} width="9" height="9" fill="#e3c98b" transform={`rotate(45 ${x} ${yy})`} />;
            })}

            {/* Movement: two rings geared to the year, one turn per decade */}
            <g className="nav-gear" style={{ transform: `rotate(${(year - min) * 36}deg)` }}>
              <circle cx={C} cy={C} r="178" fill="none" stroke="#c9a55c" strokeOpacity="0.28" strokeWidth="0.75" />
              {Array.from({ length: 60 }, (_, i) => {
                const [x1, y1] = polar(i * 6, 178);
                const [x2, y2] = polar(i * 6, i % 5 === 0 ? 168 : 173);
                return <line key={i} x1={x1.toFixed(2)} y1={y1.toFixed(2)} x2={x2.toFixed(2)} y2={y2.toFixed(2)} stroke="#c9a55c" strokeOpacity={i % 5 === 0 ? 0.7 : 0.3} strokeWidth="1" />;
              })}
              <circle cx={C} cy={C - 178} r="3.5" fill="#d6956d" />
            </g>
            <g className="nav-gear" style={{ transform: `rotate(${-(year - min) * 12}deg)` }}>
              <circle cx={C} cy={C} r="156" fill="none" stroke="#b9764f" strokeOpacity="0.35" strokeWidth="0.75" strokeDasharray="2 9" />
            </g>

            {/* Read-out */}
            <circle cx={C} cy={C} r="146" fill={`url(#${gradId}-well)`} stroke="#c9a55c" strokeOpacity="0.3" strokeWidth="1" />
            <text x={C} y="232" textAnchor="middle" className="font-sans" fontSize="12" letterSpacing="4" fill="#aaa193">
              YEAR
            </text>
            <text
              key={year}
              x={C}
              y="318"
              textAnchor="middle"
              className="nav-year font-serif"
              fontSize="104"
              fill={accent}
              style={{ fontVariantNumeric: "tabular-nums lining-nums" }}
              data-testid="navigator-year"
            >
              {year}
            </text>
            <text x={C} y="360" textAnchor="middle" className="font-sans" fontSize="12.5" letterSpacing="2.2" fill="#ede5d5" fillOpacity="0.8">
              {decade ? decade.mood.toUpperCase().slice(0, 34) : ""}
            </text>
            <text x={C} y="388" textAnchor="middle" className="font-sans" fontSize="12" letterSpacing="1.5" fill="#b9764f">
              {yearsBack === 0 ? "THE EDGE OF THE ARCHIVE" : `${yearsBack} ${yearsBack === 1 ? "YEAR" : "YEARS"} BEFORE ${max}`}
            </text>

            {/* The hand */}
            <g className="nav-hand" style={{ transform: `rotate(${angle}deg)` }}>
              <path d={`M ${C} ${C - 226} l 7 -32 l -7 -10 l -7 10 z`} fill={accent} />
              <line x1={C} y1={C - 150} x2={C} y2={C - 184} stroke={accent} strokeWidth="2" strokeLinecap="round" />
              <circle cx={C} cy={C - 270} r="11" fill="#0f0f10" stroke={accent} strokeWidth="2.5" />
              <circle cx={C} cy={C - 270} r="4" fill={accent} />
            </g>

            {focused && <circle cx={C} cy={C} r="298" fill="none" stroke="#e3c98b" strokeWidth="3" />}

            {/* Interaction surface: the whole scale band. The centre stays free so the page can still be scrolled by touch. */}
            <g
              role="slider"
              tabIndex={0}
              aria-label="Year. Drag the hand, or use the arrow keys; Page Up and Page Down move a decade."
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={year}
              aria-valuetext={`${year}${headlines[year] ? `. ${headlines[year]}` : ""}`}
              aria-orientation="horizontal"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onKeyDown={onKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="cursor-grab outline-none active:cursor-grabbing"
              style={{ touchAction: "none" }}
              data-testid="navigator-dial"
            >
              <circle cx={C} cy={C} r="236" fill="none" stroke="transparent" strokeWidth="112" pointerEvents="stroke" />
            </g>
          </svg>
        </div>

        {/* ── Controls ── */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Travel through time">
          <NavButton label="Count backwards through the years" pressed={direction === -1} onClick={() => travel(-1)} disabled={year <= min} testId="navigator-back">
            <Rewind className="h-4 w-4" aria-hidden="true" />
          </NavButton>
          <NavButton label="Back one year" onClick={() => step(-1)} disabled={year <= min} testId="navigator-prev">
            <StepBack className="h-4 w-4" aria-hidden="true" />
          </NavButton>
          <button
            type="button"
            onClick={() => {
              setHasTravelled(true);
              setDirection(playing ? 0 : lastDirection);
            }}
            disabled={!playing && (lastDirection === 1 ? year >= max : year <= min)}
            className="flex h-12 min-w-[7.5rem] items-center justify-center gap-2 border border-gold bg-gold px-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink-950 transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-40"
            data-testid="navigator-toggle"
          >
            {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            {playing ? "Pause" : hasTravelled ? "Resume" : "Travel"}
          </button>
          <NavButton label="Forward one year" onClick={() => step(1)} disabled={year >= max} testId="navigator-next">
            <StepForward className="h-4 w-4" aria-hidden="true" />
          </NavButton>
          <NavButton label="Count forwards through the years" pressed={direction === 1} onClick={() => travel(1)} disabled={year >= max} testId="navigator-forward">
            <FastForward className="h-4 w-4" aria-hidden="true" />
          </NavButton>
        </div>

        <div className="mt-3 flex flex-wrap items-start justify-center gap-x-5 gap-y-3 text-xs text-muted">
          <button
            type="button"
            onClick={() => setSpeed((s) => (s + 1) % SPEEDS.length)}
            className="flex h-10 items-center gap-2 px-2 uppercase tracking-[0.16em] transition-colors hover:text-gold-bright"
            aria-label={`Travel speed: ${SPEEDS[speed].label}, ${SPEEDS[speed].perSecond} years a second. Change speed.`}
            data-testid="navigator-speed"
          >
            <Gauge className="h-4 w-4" aria-hidden="true" />
            Speed · <span className="text-parchment">{SPEEDS[speed].label}</span>
          </button>
          <form onSubmit={submitEntry} className="flex h-10 items-center gap-2" noValidate>
            <label htmlFor={entryId} className="uppercase tracking-[0.16em]">
              Go to
            </label>
            <input
              id={entryId}
              inputMode="numeric"
              maxLength={4}
              placeholder={String(year)}
              value={entry}
              onChange={(e) => {
                setEntry(e.target.value.replace(/\D/g, ""));
                setEntryError(null);
              }}
              aria-invalid={entryError ? true : undefined}
              aria-describedby={entryError ? errorId : undefined}
              className="h-9 w-[4.5rem] border-0 border-b border-line-strong bg-transparent px-1 text-center font-serif text-lg tabular-nums text-parchment placeholder:text-dim focus-visible:border-gold"
              data-testid="navigator-entry"
            />
            <button type="submit" className="h-9 border-b border-transparent px-1 uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:text-gold-bright">
              Set
            </button>
          </form>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={sound}
            className="flex h-10 items-center gap-2 px-2 uppercase tracking-[0.16em] transition-colors hover:text-gold-bright"
            data-testid="navigator-sound"
          >
            {sound ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
            Ticking · <span className="text-parchment">{sound ? "On" : "Off"}</span>
          </button>
        </div>
        {entryError && (
          <p id={errorId} role="alert" className="mt-2 text-center text-xs text-amber-200">
            {entryError}
          </p>
        )}
      </div>
    </div>
  );
}

function NavButton({
  label,
  pressed,
  disabled,
  onClick,
  testId,
  children,
}: {
  label: string;
  pressed?: boolean;
  disabled?: boolean;
  onClick: () => void;
  testId: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      data-testid={testId}
      className={`flex h-12 w-12 items-center justify-center border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
        pressed ? "border-gold bg-gold/15 text-gold-bright" : "border-line-strong text-parchment/85 hover:border-gold hover:text-gold-bright"
      }`}
    >
      {children}
    </button>
  );
}
