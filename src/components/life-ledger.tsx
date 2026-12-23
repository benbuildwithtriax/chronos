import Link from "next/link";
import { eventYear } from "@/lib/content";
import type { HistoricalEvent } from "@/lib/types";

const STAGES: { label: string; until: number }[] = [
  { label: "Childhood", until: 12 },
  { label: "Teens", until: 19 },
  { label: "Twenties", until: 29 },
  { label: "Thirties", until: 39 },
  { label: "Forties", until: 49 },
  { label: "Fifties", until: 59 },
  { label: "Sixty and after", until: Infinity },
];

/**
 * A life set against the archive: each event with the age a person born in
 * `birthYear` had reached that year. Ages are the year's difference, so they
 * can be one too high for anyone whose birthday fell later in the year.
 */
export function LifeLedger({
  birthYear,
  events,
  marked,
  markLabel = "Took part",
  subject = "you",
}: {
  birthYear: number;
  events: HistoricalEvent[];
  /** Slugs to single out, e.g. the events a person is linked to. */
  marked?: Set<string>;
  markLabel?: string;
  /** Used in the hidden label for each age: "you" or a name. */
  subject?: string;
}) {
  const rows = events.map((e) => ({ event: e, year: eventYear(e), age: eventYear(e) - birthYear })).filter((r) => r.age >= 0);
  const stages = STAGES.map((stage, i) => ({
    ...stage,
    rows: rows.filter((r) => r.age <= stage.until && r.age > (i === 0 ? -1 : STAGES[i - 1].until)),
  })).filter((s) => s.rows.length > 0);
  if (!stages.length) return null;

  return (
    <div className="grid gap-x-12 gap-y-10 md:grid-cols-2" data-testid="life-ledger">
      {stages.map((stage) => (
        <section key={stage.label} aria-label={stage.label}>
          <h3 className="flex items-baseline justify-between border-b border-accent/50 pb-2 font-serif text-2xl text-parchment">
            {stage.label}
            <span className="text-xs tabular-nums text-dim">
              {birthYear + stage.rows[0].age}–{birthYear + stage.rows[stage.rows.length - 1].age}
            </span>
          </h3>
          <ol>
            {stage.rows.map(({ event, year, age }) => {
              const isMarked = marked?.has(event.slug);
              return (
                <li key={event.slug} className="border-b border-line">
                  <Link href={`/events/${event.slug}`} className="group flex items-baseline gap-4 py-2.5">
                    <span className="w-14 shrink-0 text-xs uppercase tracking-[0.14em] text-accent">
                      <span className="sr-only">When {subject} would have been </span>
                      {age === 0 ? "Born" : `Age ${age}`}
                    </span>
                    <span className={`flex-1 leading-snug group-hover:text-accent ${isMarked ? "font-serif text-xl text-parchment" : "text-[0.95rem] text-parchment/80"}`}>
                      {event.title}
                      {isMarked && <span className="ml-2 align-middle text-[0.62rem] uppercase tracking-[0.16em] text-accent">{markLabel}</span>}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-dim">{year}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
