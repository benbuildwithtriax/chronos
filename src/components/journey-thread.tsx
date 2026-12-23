import { ArrowLeft, ArrowRight, Waypoints } from "lucide-react";
import Link from "next/link";
import { journeysThrough } from "@/lib/content";
import type { JourneyStep } from "@/lib/types";

/**
 * Shows where an article sits on any curated journey it belongs to: the stop
 * before, the stop after, and the stated reason each one follows.
 */
export function JourneyThread({ kind, id }: { kind: JourneyStep["kind"]; id: string }) {
  const threads = journeysThrough(kind, id);
  if (!threads.length) return null;
  return (
    <section aria-labelledby="journeys-h" className="container-page mt-24" data-testid="journey-thread">
      <p className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
        <Waypoints className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> Connected history
      </p>
      <h2 id="journeys-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
        Part of a longer story
      </h2>
      <div className="mt-10 space-y-10">
        {threads.map(({ journey, index, current, previous, next }) => (
          <div key={journey.slug} className="border-t border-line-strong pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <Link href={`/journeys/${journey.slug}`} className="font-serif text-2xl text-parchment hover:text-gold-bright md:text-3xl">
                {journey.title}
              </Link>
              <p className="text-xs uppercase tracking-[0.18em] text-dim">
                Stop {index + 1} of {journey.stops.length}
              </p>
            </div>
            <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-muted">{current.step.link}</p>
            <div className="mt-6 grid border-t border-line sm:grid-cols-2 sm:divide-x sm:divide-line">
              {previous ? (
                <Link href={previous.href} className="group block py-5 sm:pr-8">
                  <span className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-dim">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Before this · {previous.when}
                  </span>
                  <span className="mt-2 block font-serif text-xl leading-snug text-parchment group-hover:text-gold-bright">{previous.title}</span>
                </Link>
              ) : (
                <div className="py-5 text-sm text-dim sm:pr-8">This is where the journey begins.</div>
              )}
              {next ? (
                <Link href={next.href} className="group block border-line py-5 max-sm:border-t sm:pl-8 sm:text-right">
                  <span className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-dim sm:justify-end">
                    What followed · {next.when} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 block font-serif text-xl leading-snug text-parchment group-hover:text-gold-bright">{next.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{next.step.link}</span>
                </Link>
              ) : (
                <div className="border-line py-5 text-sm text-dim max-sm:border-t sm:pl-8 sm:text-right">This is the journey’s last stop so far.</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
