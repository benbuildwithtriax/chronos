"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SPLASH_SESSION_KEY, SPLASH_VISITED_KEY } from "@/lib/splash-boot";
import { disableSound, enableSound, tick } from "@/lib/tick";

const C = 300;
const FLASH_YEARS = [1900, 1920, 1945, 1960, 1989, 2001];

function point(angle: number, r: number): [number, number] {
  const rad = (angle * Math.PI) / 180;
  return [C + r * Math.sin(rad), C - r * Math.cos(rad)];
}

/**
 * The CHRONOS opening sequence: darkness, an instrument waking, years moving,
 * the wordmark, and a way in. It is an overlay above the fully rendered page,
 * never a gate in front of it: it can be skipped at any moment, it leaves by
 * itself, and a CSS fail-safe removes it even if this script never runs.
 */
export function Splash() {
  // Read once, on the client, whether the boot script switched the splash on.
  const [active, setActive] = useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("splash"));
  const [returning] = useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("splash-returning"));
  const [year, setYear] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [sound, setSound] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    try {
      sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
      localStorage.setItem(SPLASH_VISITED_KEY, "1");
    } catch {
      /* Storage unavailable: the splash will simply show again next time. */
    }
    setLeaving(true);
    window.setTimeout(() => {
      document.documentElement.classList.remove("splash", "splash-returning");
      for (const el of document.querySelectorAll("[data-behind-splash]")) el.removeAttribute("inert");
      setActive(false);
    }, 700);
  }, []);

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));

    // Keep keyboard and screen-reader focus inside the sequence while it is up.
    for (const el of document.querySelectorAll("[data-behind-splash]")) el.setAttribute("inert", "");

    const thisYear = new Date().getFullYear();
    if (reduced) {
      // No motion: show the finished instrument and the way in at once.
      at(0, () => {
        setYear(thisYear);
        setRevealed(true);
      });
    } else if (returning) {
      // Returning visitors get a brief transition, then the museum.
      at(0, () => {
        setYear(thisYear);
        setRevealed(true);
      });
      at(1700, finish);
    } else {
      const years = [...FLASH_YEARS, thisYear];
      years.forEach((y, i) =>
        at(2100 + i * 330, () => {
          setYear(y);
          tick(i === years.length - 1 ? "century" : "decade");
        }),
      );
      at(2100 + years.length * 330 + 250, () => setRevealed(true));
      // Never hold anyone here: enter automatically if nothing is pressed.
      at(12000, finish);
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("keydown", onKey);
    };
  }, [active, returning, finish]);

  useEffect(() => {
    if (active && revealed) enterRef.current?.focus({ preventScroll: true });
  }, [active, revealed]);

  const toggleSound = () => {
    if (sound) {
      disableSound();
      setSound(false);
    } else if (enableSound()) {
      setSound(true);
      tick("decade");
    }
  };

  return (
    <div
      className={`splash-screen fixed inset-0 z-[200] flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 text-center ${
        leaving ? "is-leaving" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="CHRONOS opening sequence"
      data-testid="splash"
    >
      <button
        type="button"
        onClick={finish}
        className="absolute right-4 top-4 z-10 h-11 px-4 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-parchment/70 transition-colors hover:text-gold-bright sm:right-8 sm:top-6"
        data-testid="splash-skip"
      >
        Skip intro
      </button>
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={sound}
        className="absolute bottom-4 left-4 z-10 flex h-11 items-center gap-2 px-3 text-[0.68rem] uppercase tracking-[0.2em] text-parchment/50 transition-colors hover:text-gold-bright sm:bottom-6 sm:left-8"
      >
        {sound ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
        Sound {sound ? "on" : "off"}
      </button>

      <svg viewBox="0 0 600 600" className="pointer-events-none absolute left-1/2 top-1/2 w-[min(92vw,82vh)] max-w-[44rem] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        {/* Scene 1: a faint gold circle in the dark */}
        <circle className="splash-ring" cx={C} cy={C} r="286" stroke="#c9a55c" strokeOpacity="0.75" strokeWidth="1.5" style={{ ["--len" as string]: 1797, ["--dur" as string]: "1.9s", ["--delay" as string]: "0.25s" }} transform={`rotate(-90 ${C} ${C})`} />
        {/* Scene 2: the instrument wakes */}
        <circle className="splash-ring" cx={C} cy={C} r="258" stroke="#c9a55c" strokeOpacity="0.3" strokeWidth="1" style={{ ["--len" as string]: 1621, ["--dur" as string]: "1.5s", ["--delay" as string]: "0.9s" }} transform={`rotate(90 ${C} ${C})`} />
        <circle className="splash-ring" cx={C} cy={C} r="190" stroke="#b9764f" strokeOpacity="0.45" strokeWidth="1" style={{ ["--len" as string]: 1194, ["--dur" as string]: "1.4s", ["--delay" as string]: "1.15s" }} transform={`rotate(-30 ${C} ${C})`} />
        <g className="splash-fade" style={{ ["--delay" as string]: "1.3s", ["--dur" as string]: "1.2s" }}>
          <g className="splash-spin">
            {Array.from({ length: 130 }, (_, i) => {
              const a = (i / 130) * 360;
              const decade = i % 10 === 0;
              const [x1, y1] = point(a, 274);
              const [x2, y2] = point(a, decade ? 258 : 267);
              return <line key={i} x1={x1.toFixed(2)} y1={y1.toFixed(2)} x2={x2.toFixed(2)} y2={y2.toFixed(2)} stroke={decade ? "#e3c98b" : "#ede5d5"} strokeOpacity={decade ? 0.9 : 0.28} strokeWidth={decade ? 1.6 : 1} />;
            })}
            {Array.from({ length: 13 }, (_, i) => {
              const [x, y] = point((i * 10 * 360) / 130, 236);
              return (
                <text key={i} x={x.toFixed(2)} y={y.toFixed(2)} textAnchor="middle" dominantBaseline="central" className="font-sans" fontSize="13" letterSpacing="0.5" fill="#aaa193">
                  {1900 + i * 10}
                </text>
              );
            })}
          </g>
        </g>
      </svg>

      <div className="relative flex min-h-[19rem] w-full max-w-xl flex-col items-center justify-center">
        {/* Scene 3: time activates */}
        <p
          key={year ?? "blank"}
          className={`nav-year font-serif text-7xl tabular-nums text-gold sm:text-8xl ${revealed ? "opacity-0 transition-opacity duration-500" : ""} ${year === null ? "invisible" : ""}`}
          aria-hidden="true"
          data-testid="splash-year"
        >
          {year ?? 1900}
        </p>
        {/* Scenes 4 and 5: the name, and the way in */}
        <div className={`absolute inset-x-0 flex flex-col items-center transition-all duration-1000 ${revealed ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
          <p className="font-serif text-4xl tracking-[0.3em] text-parchment sm:text-6xl" style={{ marginRight: "-0.3em" }}>
            CHRONOS
          </p>
          <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-parchment/75 sm:text-base">
            Travel through time. Explore forgotten worlds. Understand how we got here.
          </p>
          <button
            ref={enterRef}
            type="button"
            onClick={finish}
            tabIndex={revealed ? 0 : -1}
            className="mt-9 border border-gold bg-gold/10 px-9 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-bright transition-colors hover:bg-gold hover:text-ink-950"
            data-testid="splash-enter"
          >
            Enter Chronos
          </button>
        </div>
      </div>
    </div>
  );
}
