import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Enter, Reveal } from "@/components/motion";
import { DayPicker } from "@/components/on-this-day";
import { calendar, entriesForDay, regionLabel } from "@/lib/content";
import { MONTHS, allDayKeys, daySlug, formatDayKey, keyFromDaySlug, shiftDayKey } from "@/lib/dates";
import type { OnThisDayKind } from "@/lib/types";

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allDayKeys().map((key) => ({ day: daySlug(key) }));
}

export async function generateMetadata({ params }: PageProps<"/on-this-day/[day]">): Promise<Metadata> {
  const { day } = await params;
  const key = keyFromDaySlug(day);
  if (!key) return {};
  const entries = entriesForDay(key);
  const label = formatDayKey(key);
  const lead = entries
    .slice(0, 3)
    .map((e) => `${e.title} (${e.year})`)
    .join("; ");
  return {
    title: `${label} in History`,
    description: entries.length
      ? `What happened on ${label}: ${lead}.`
      : `CHRONOS holds no securely dated entry for ${label} yet. Browse nearby dates in the calendar.`,
    alternates: { canonical: `/on-this-day/${day}` },
    // Days with nothing to show are kept out of search results.
    robots: entries.length ? undefined : { index: false, follow: true },
  };
}

const kindLabel: Record<OnThisDayKind, string> = {
  event: "Event",
  birth: "Born",
  death: "Died",
  culture: "Culture",
  technology: "Technology",
  science: "Science",
};

function nearestWithEntries(key: string, direction: 1 | -1): string | undefined {
  let k = key;
  for (let i = 0; i < 366; i++) {
    k = shiftDayKey(k, direction);
    if (calendar.get(k)?.length) return k;
  }
  return undefined;
}

export default async function DayPage({ params }: PageProps<"/on-this-day/[day]">) {
  const { day } = await params;
  const key = keyFromDaySlug(day);
  if (!key) notFound();

  const entries = entriesForDay(key);
  const [m, d] = key.split("-").map(Number);
  const prev = shiftDayKey(key, -1);
  const next = shiftDayKey(key, 1);

  return (
    <article>
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgb(201_165_92/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container-page pb-12 pt-36 md:pt-44">
          <Breadcrumbs
            trail={[
              { label: "On This Day", href: "/on-this-day" },
              { label: formatDayKey(key), href: `/on-this-day/${day}` },
            ]}
            className="mb-10"
          />
          <Enter>
            <p className="eyebrow">A day in history</p>
            <h1 className="mt-4 flex flex-wrap items-end gap-x-6">
              <span className="display text-[9rem] leading-[0.8] text-gold md:text-[13rem]">{d}</span>
              <span className="display pb-2 text-5xl text-parchment md:text-7xl">{MONTHS[m - 1]}</span>
            </h1>
            <p className="mt-6 text-muted">
              {entries.length
                ? `${entries.length} ${entries.length === 1 ? "entry" : "entries"} in the archive for this date.`
                : "No securely dated entry in the archive for this date."}
            </p>
          </Enter>
          <Enter delay={0.15} className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <DayPicker month={m - 1} day={d} />
            <nav aria-label="Adjacent days" className="flex gap-3">
              <Link href={`/on-this-day/${daySlug(prev)}`} className="btn btn-ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {formatDayKey(prev)}
              </Link>
              <Link href={`/on-this-day/${daySlug(next)}`} className="btn btn-ghost">
                {formatDayKey(next)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </nav>
          </Enter>
        </div>
      </header>

      <div className="container-page">
        {entries.length > 0 ? (
          <ol className="border-t border-line-strong">
            {entries.map((e, i) => (
              <Reveal as="li" key={`${e.year}-${e.title}`} delay={Math.min(i, 5) * 0.04}>
                <div className="grid gap-x-10 gap-y-3 border-b border-line py-9 md:grid-cols-[10rem_minmax(0,1fr)]">
                  <div>
                    <p className="display text-6xl text-gold">{e.year}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-copper-bright">
                      {kindLabel[e.kind]} · {regionLabel[e.region]}
                    </p>
                  </div>
                  <div>
                    <h2 className="font-serif text-3xl leading-tight text-parchment md:text-4xl">
                      {e.href ? (
                        <Link href={e.href} className="hover:text-gold-bright">
                          {e.title}
                        </Link>
                      ) : (
                        e.title
                      )}
                    </h2>
                    <p className="mt-3 max-w-[64ch] leading-relaxed text-parchment/80">{e.text}</p>
                    <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
                      {e.href && (
                        <Link href={e.href} className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em] text-gold-bright hover:underline">
                          Read the full story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                      {e.reference && (
                        <a
                          href={e.reference.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-dim hover:text-gold-bright"
                        >
                          Source: {e.reference.publisher}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        ) : (
          <EmptyDay dayKey={key} />
        )}
      </div>
    </article>
  );
}

function EmptyDay({ dayKey }: { dayKey: string }) {
  const before = nearestWithEntries(dayKey, -1);
  const after = nearestWithEntries(dayKey, 1);
  return (
    <div className="border-l-2 border-gold/50 pl-6 md:pl-10">
      <h2 className="display text-4xl text-parchment md:text-5xl">Nothing recorded here yet</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        CHRONOS only lists a moment under a date when the exact day is securely documented. Plenty happened on{" "}
        {formatDayKey(dayKey)}; the archive simply has not catalogued it yet, and it will not invent an entry to fill the
        space.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        {before && (
          <Link href={`/on-this-day/${daySlug(before)}`} className="btn btn-ghost">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Nearest earlier: {formatDayKey(before)}
          </Link>
        )}
        {after && (
          <Link href={`/on-this-day/${daySlug(after)}`} className="btn btn-primary">
            Nearest later: {formatDayKey(after)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
