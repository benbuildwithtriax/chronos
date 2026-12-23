import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { eventYear, getDecade } from "@/lib/content";
import type { HistoricalEvent } from "@/lib/types";

/** Events as a ledger: the decade stands in the margin and its events read down beside it. */
export function EventLedger({ list, className = "mt-12" }: { list: HistoricalEvent[]; className?: string }) {
  const groups = new Map<number, HistoricalEvent[]>();
  for (const e of [...list].sort((a, b) => eventYear(a) - eventYear(b))) {
    const d = Math.floor(eventYear(e) / 10) * 10;
    groups.set(d, [...(groups.get(d) ?? []), e]);
  }
  return (
    <div className={`border-b border-line-strong ${className}`}>
      {[...groups.entries()].map(([d, items]) => (
        <div key={d} className="grid gap-x-10 gap-y-2 border-t border-line-strong py-8 md:grid-cols-[9rem_minmax(0,1fr)]">
          <p>
            {getDecade(`${d}s`) ? (
              <Link href={`/decades/${d}s`} className="display text-4xl text-gold hover:text-gold-bright" aria-label={`The ${d}s`}>
                {d}s
              </Link>
            ) : (
              <span className="display text-4xl text-gold">{d}s</span>
            )}
          </p>
          <div className={`gap-x-12 ${items.length > 1 ? "lg:columns-2" : ""}`}>
            {items.map((e) => (
              <EventCard key={e.slug} event={e} variant="compact" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
