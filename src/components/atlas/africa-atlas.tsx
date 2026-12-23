"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useId, useState, type CSSProperties } from "react";

export interface AtlasState {
  slug: string;
  name: string;
  /** The entry's own dating, e.g. "c. 1235 – c. 1600". */
  period: string;
  region: string;
  summary: string;
  from: number;
  to: number;
  sites: { name: string; x: number; y: number; note?: string }[];
}

interface Props {
  states: AtlasState[];
  box: [number, number, number, number];
  map: { land: string; rivers: string };
  rivers: string[];
}

/* The time band is not linear: three thousand years before the common era
   share the first third, so the crowded last millennium has room. The ticks
   say so. */
const SEGMENTS: [number, number, number, number][] = [
  [-3100, 0, 0, 0.3],
  [0, 1000, 0.3, 0.52],
  [1000, 2000, 0.52, 1],
];
const AXIS_START = SEGMENTS[0][0];
const AXIS_END = SEGMENTS[2][1];
const TICKS = [-3000, -2000, -1000, 0, 500, 1000, 1250, 1500, 1750, 2000];
/** Ticks dropped on narrow screens, where they would collide. */
const MINOR = new Set([-2000, -1000, 1250, 1750]);

function position(year: number): number {
  const y = Math.min(AXIS_END, Math.max(AXIS_START, year));
  for (const [a, b, p, q] of SEGMENTS) if (y <= b) return p + ((y - a) / (b - a)) * (q - p);
  return 1;
}
function yearAt(pos: number): number {
  for (const [a, b, p, q] of SEGMENTS) if (pos <= q) return Math.round((a + ((pos - p) / (q - p)) * (b - a)) / 10) * 10;
  return AXIS_END;
}
const label = (year: number) => (year < 0 ? `${-year} BCE` : year === 0 ? "1 CE" : `${year} CE`);

/**
 * African states through time: a map of capitals and trading towns above a
 * band showing when each state existed. Moving the year shows which were
 * alive together; choosing a state lights its sites.
 */
export function AfricaAtlas({ states, box, map, rivers }: Props) {
  const [pos, setPos] = useState(() => Math.round(position(1350) * 1000));
  const [chosen, setChosen] = useState<string | null>(null);
  const sliderId = useId();
  const year = yearAt(pos / 1000);
  const alive = states.filter((s) => s.from <= year && s.to >= year);
  const aliveSet = new Set(alive.map((s) => s.slug));
  const selected = states.find((s) => s.slug === chosen);
  const unit = box[2] / 100;

  return (
    <div data-testid="africa-atlas">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-12">
        {/* ── Map ── */}
        <div>
          <div className="border border-line bg-ink-950">
            <svg viewBox={box.join(" ")} className="block w-full" role="img" aria-label={`Map of Africa showing the sites of ${alive.length} states and trading worlds that existed around ${label(year)}`}>
              <use href={map.land} fill="#1d1b18" stroke="#c9a55c" strokeOpacity="0.4" strokeWidth={unit * 0.28} strokeLinejoin="round" />
              <use href={map.rivers} stroke="#5d7d8f" strokeOpacity="0.65" strokeWidth={unit * 0.4} />
              {states.flatMap((s) => {
                const on = aliveSet.has(s.slug);
                const isSelected = s.slug === chosen;
                return s.sites.map((site) => (
                  <g key={`${s.slug}-${site.name}`} opacity={isSelected ? 1 : on ? (chosen ? 0.55 : 1) : 0.16} style={{ transition: "opacity .5s" }}>
                    <rect
                      x={site.x - unit * (isSelected ? 1.15 : 0.85)}
                      y={site.y - unit * (isSelected ? 1.15 : 0.85)}
                      width={unit * (isSelected ? 2.3 : 1.7)}
                      height={unit * (isSelected ? 2.3 : 1.7)}
                      transform={`rotate(45 ${site.x} ${site.y})`}
                      fill={isSelected ? "#e3c98b" : on ? "#d6956d" : "#8b8477"}
                      stroke="#09090a"
                      strokeWidth={unit * 0.25}
                    />
                    {isSelected && (
                      <text
                        x={site.x + unit * 2.4}
                        y={site.y + unit * 1.1}
                        fontSize={unit * 3.3}
                        className="font-sans"
                        fill="#ede5d5"
                        stroke="#09090a"
                        strokeWidth={unit * 0.9}
                        paintOrder="stroke"
                      >
                        {site.name}
                      </text>
                    )}
                  </g>
                ));
              })}
            </svg>
          </div>
          <p className="mt-2 text-[0.68rem] leading-relaxed text-dim">
            Marks are capitals and principal towns named in each history. No borders are drawn: for most of these states none can be reliably
            reconstructed. Rivers shown: {rivers.join(", ")}.
          </p>
        </div>

        {/* ── Year, band and detail ── */}
        <div className="min-w-0">
          <label htmlFor={sliderId} className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-gold">
            Move through five thousand years
          </label>
          <div className="mt-2 flex items-baseline gap-4">
            <span className="display whitespace-nowrap text-4xl tabular-nums text-gold-bright sm:text-5xl md:text-6xl" data-testid="africa-atlas-year">
              {label(year)}
            </span>
            <span className="text-sm text-muted" aria-live="polite">
              {alive.length} of these {alive.length === 1 ? "histories was" : "histories were"} under way
            </span>
          </div>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={1000}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-valuetext={`About ${label(year)}: ${alive.map((s) => s.name).join(", ") || "none of these states"}`}
            className="mt-3 h-11 w-full accent-[#c9a55c]"
            data-testid="africa-atlas-slider"
          />

          <div className="relative mt-1 overflow-hidden">
            {/* Scale */}
            <div className="relative h-6 border-b border-line-strong text-[0.62rem] text-dim" aria-hidden="true">
              {TICKS.map((t) => (
                <span
                  key={t}
                  className={`absolute bottom-0 pb-1 tabular-nums ${t === AXIS_START + 100 ? "" : t === AXIS_END ? "-translate-x-full" : "-translate-x-1/2"} ${MINOR.has(t) ? "hidden sm:inline" : ""}`}
                  style={{ left: `${position(t) * 100}%` }}
                >
                  {t < 0 ? `${-t} BCE` : t === 0 ? "1 CE" : t}
                </span>
              ))}
            </div>
            <ol className="relative">
              {states.map((s) => {
                const left = position(s.from) * 100;
                const width = Math.max(1.2, position(s.to) * 100 - left);
                const on = aliveSet.has(s.slug);
                const isSelected = s.slug === chosen;
                // The name sits after the bar unless the bar ends too near the edge; on narrow screens it sits above.
                const before = left + width > 62;
                const vars = { "--l": before ? "auto" : `${left + width}%`, "--r": before ? `${100 - left}%` : "auto" } as CSSProperties;
                return (
                  <li key={s.slug} className="relative h-12 border-b border-line/60 sm:h-9">
                    <button
                      type="button"
                      onClick={() => setChosen(isSelected ? null : s.slug)}
                      aria-pressed={isSelected}
                      className="group absolute inset-0 w-full text-left"
                      data-testid={`africa-band-${s.slug}`}
                    >
                      <span
                        className="absolute top-7 h-2.5 transition-colors duration-500 sm:top-1/2 sm:-translate-y-1/2"
                        style={{ left: `${left}%`, width: `${width}%`, background: isSelected ? "#e3c98b" : on ? "#d6956d" : "#4a443a" }}
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute left-0 top-1.5 whitespace-nowrap text-xs transition-colors group-hover:text-gold-bright sm:left-(--l) sm:right-(--r) sm:top-1/2 sm:-translate-y-1/2 sm:px-2 ${
                          isSelected ? "text-gold-bright" : on ? "text-parchment" : "text-dim"
                        }`}
                        style={vars}
                      >
                        {s.name}
                        <span className="sr-only">
                          , {s.period}
                          {on ? ", under way in the chosen year" : ""}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            {/* The chosen year, drawn through every row */}
            <span className="pointer-events-none absolute bottom-0 top-6 w-px bg-gold-bright/70" style={{ left: `${(pos / 1000) * 100}%` }} aria-hidden="true" />
          </div>
          <p className="mt-2 text-[0.68rem] leading-relaxed text-dim">
            The scale is compressed before 1000 CE. Bars follow each history’s own dating, much of which is approximate.
          </p>
        </div>
      </div>

      {/* ── The chosen state, or those alive in the chosen year ── */}
      <div className="mt-8 border-t border-line pt-6" aria-live="polite">
        {selected ? (
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end" data-testid="africa-atlas-detail">
            <div>
              <p className="text-xs text-copper-bright">
                {selected.region} · {selected.period}
              </p>
              <h3 className="display mt-2 text-4xl text-parchment">{selected.name}</h3>
              <p className="mt-3 max-w-[68ch] leading-relaxed text-muted">{selected.summary}</p>
              {selected.sites.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-parchment/85">
                  {selected.sites.map((site) => (
                    <li key={site.name}>
                      {site.name}
                      {site.note && <span className="text-dim"> · {site.note}</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-dim">A process spanning the Atlantic coast and four centuries, so it has no single mark on the map.</p>
              )}
            </div>
            <Link href={`/africa/${selected.slug}`} className="btn btn-primary">
              Read the history <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div>
            <p className="eyebrow">Under way around {label(year)}</p>
            {alive.length ? (
              <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                {alive.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/africa/${s.slug}`} className="font-serif text-2xl text-parchment hover:text-gold-bright">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">None of the histories in this gallery covers this year. That is a gap in the gallery, not in the past.</p>
            )}
            <p className="mt-4 text-xs text-dim">Choose a bar to light a state’s sites on the map.</p>
          </div>
        )}
      </div>
    </div>
  );
}
