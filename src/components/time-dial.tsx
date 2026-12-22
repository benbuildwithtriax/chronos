"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

export interface DialDecade {
  slug: string;
  startYear: number;
  title: string;
  accent: string;
}

interface Props {
  min: number;
  max: number;
  initial: number;
  /** One headline per year. */
  headlines: Record<number, string>;
  decades: DialDecade[];
}

/**
 * The portal control on the homepage: drag through 126 years and watch the
 * headline change, then step into that year or its decade.
 */
export function TimeDial({ min, max, initial, headlines, decades }: Props) {
  const [year, setYear] = useState(initial);
  const sliderId = useId();
  const decade = decades.find((d) => year >= d.startYear && year <= d.startYear + 9);
  const accent = decade?.accent ?? "#c9a55c";
  const headline = headlines[year];
  const progress = ((year - min) / (max - min)) * 100;

  return (
    <div className="border border-line-strong bg-ink-950/75 p-6 backdrop-blur-sm md:p-9" style={{ borderColor: `${accent}66` }}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <label htmlFor={sliderId} className="eyebrow">
          Set the dial
        </label>
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          {decade ? (
            <>
              The {decade.slug} · <span style={{ color: accent }}>{decade.title}</span>
            </>
          ) : null}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-x-8 gap-y-3">
        <output
          htmlFor={sliderId}
          className="display block text-[5.5rem] leading-[0.85] tabular-nums transition-colors duration-500 sm:text-[7.5rem]"
          style={{ color: accent }}
        >
          {year}
        </output>
        <div className="min-h-[4.5rem] min-w-0 flex-1 basis-64 pb-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={year}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="line-clamp-3 font-serif text-xl leading-snug text-parchment/95 md:text-2xl"
            >
              {headline ?? "Step in to see what the archive holds for this year."}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative mt-7">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line-strong" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-0 top-1/2 h-px -translate-y-1/2 transition-colors duration-500"
          style={{ width: `${progress}%`, background: accent }}
          aria-hidden="true"
        />
        <input
          id={sliderId}
          type="range"
          min={min}
          max={max}
          step={1}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          aria-valuetext={`${year}${headline ? `: ${headline}` : ""}`}
          className="time-dial relative z-10 block h-11 w-full cursor-ew-resize appearance-none bg-transparent"
          style={{ ["--thumb" as string]: accent }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[0.68rem] tabular-nums text-dim" aria-hidden="true">
        {decades
          .filter((_, i) => i % 2 === 0)
          .map((d) => (
            <span key={d.slug}>{d.startYear}</span>
          ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link href={`/time-machine/${year}`} className="btn btn-primary">
          Travel to {year} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        {decade && (
          <Link href={`/decades/${decade.slug}`} className="btn btn-ghost">
            Enter the {decade.slug}
          </Link>
        )}
      </div>
    </div>
  );
}
