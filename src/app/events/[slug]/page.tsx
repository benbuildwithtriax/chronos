import { ArrowLeft, ArrowRight, CalendarDays, Globe2, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CertaintyBadge } from "@/components/certainty";
import { EventCard } from "@/components/event-card";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { JourneyThread } from "@/components/journey-thread";
import { References } from "@/components/references";
import {
  adjacentEvents,
  categoryMeta,
  events,
  eventYear,
  getDecade,
  getEvent,
  getImage,
  getPerson,
  getTechCategory,
  getYear,
  placeOfEvent,
  regionLabel,
} from "@/lib/content";
import { atlasHref } from "@/lib/atlas";
import { decadeSlugOf, daySlug, formatDateRange, monthDayKey } from "@/lib/dates";
import { absoluteUrl, site } from "@/lib/site";
import type { HistoricalEvent } from "@/lib/types";

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  const image = getImage(`event:${slug}`);
  const title = `${event.title} (${eventYear(event)})`;
  return {
    title,
    description: event.summary,
    alternates: { canonical: `/events/${slug}` },
    openGraph: {
      type: "article",
      title,
      description: event.summary,
      url: `/events/${slug}`,
      ...(image ? { images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } : {}),
    },
  };
}

function toIso(date: string) {
  return date;
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const image = getImage(`event:${slug}`);
  const year = eventYear(event);
  const decade = getDecade(decadeSlugOf(year));
  const related = event.related.map(getEvent).filter((e): e is HistoricalEvent => Boolean(e));
  const linkedPeople = (event.people ?? []).map(getPerson).filter((p) => p !== undefined);
  const tech = event.techCategory ? getTechCategory(event.techCategory) : undefined;
  const { previous, next } = adjacentEvents(slug);
  const dayKey = monthDayKey(event.date);
  const place = placeOfEvent(slug);
  const mapHref = atlasHref(slug);
  // What else the year held, from the year collection: the same moment seen from elsewhere.
  const entry = getYear(year);
  const meanwhile = entry
    ? [
        { label: "Around the world", lines: entry.world.slice(0, 2) },
        { label: year < 1914 ? "In the territories that became Nigeria" : "In Nigeria", lines: entry.nigeria.slice(0, 1) },
        { label: "Across Africa", lines: entry.africa.slice(0, 1) },
        { label: "In the laboratory and workshop", lines: entry.technology.slice(0, 1) },
        { label: "On the radio", lines: entry.music.slice(0, 1) },
      ].filter((g) => g.lines.length > 0)
    : [];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: event.title,
          description: event.summary,
          url: absoluteUrl(`/events/${slug}`),
          inLanguage: "en-GB",
          isAccessibleForFree: true,
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          ...(image ? { image: absoluteUrl(image.src) } : {}),
          about: {
            "@type": "Event",
            name: event.title,
            startDate: toIso(event.date),
            ...(event.endDate ? { endDate: toIso(event.endDate) } : {}),
            location: { "@type": "Place", name: event.location },
          },
          citation: event.references.map((r) => ({
            "@type": "CreativeWork",
            name: r.title,
            publisher: r.publisher,
            url: r.url,
          })),
        }}
      />

      <PageHero
        tall
        image={image}
        eyebrow={event.categories.map((c) => categoryMeta[c].label).join(" · ")}
        title={event.title}
        lede={event.summary}
        trail={[
          { label: "Timeline", href: "/timeline" },
          { label: event.title, href: `/events/${slug}` },
        ]}
      >
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm text-parchment/85">
          <div className="flex items-center gap-2.5">
            <CalendarDays className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <dt className="sr-only">Date</dt>
            <dd>{formatDateRange(event.date, event.endDate)}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <dt className="sr-only">Location</dt>
            <dd>{event.location}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <Globe2 className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <dt className="sr-only">Region</dt>
            <dd>{regionLabel[event.region]}</dd>
          </div>
        </dl>
      </PageHero>

      <div className="container-page mt-14 grid gap-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-20">
        <div className="space-y-16">
          <Reveal as="section" aria-labelledby="background">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="background" className="display text-3xl text-parchment md:text-4xl">
                Historical background
              </h2>
              <CertaintyBadge kind="established" />
            </div>
            <div className="prose-museum mt-6">
              {event.background.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" aria-labelledby="what-happened">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="what-happened" className="display text-3xl text-parchment md:text-4xl">
                What happened
              </h2>
              <CertaintyBadge kind="established" />
            </div>
            <div className="prose-museum mt-6">
              {event.whatHappened.map((p, i) => (
                <p key={p} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-gold" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" aria-labelledby="why-it-mattered" className="border-l border-line-strong pl-6 md:pl-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="why-it-mattered" className="display text-3xl text-parchment md:text-4xl">
                Why it mattered
              </h2>
              <CertaintyBadge kind="interpretation" />
            </div>
            <div className="prose-museum mt-6">
              {event.whyItMattered.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" aria-labelledby="consequences">
            <h2 id="consequences" className="display text-3xl text-parchment md:text-4xl">
              Long-term consequences
            </h2>
            <ol className="mt-8 space-y-6">
              {event.consequences.map((c, i) => (
                <li key={c} className="flex gap-5">
                  <span className="font-serif text-3xl leading-none text-gold-deep" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="max-w-[62ch] leading-relaxed text-parchment/85">{c}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          {event.disputed && event.disputed.length > 0 && (
            <Reveal as="section" aria-labelledby="disputed" className="plaque border-amber-300/25 p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 id="disputed" className="display text-2xl text-parchment md:text-3xl">
                  Where accounts differ
                </h2>
                <CertaintyBadge kind="disputed" />
              </div>
              <dl className="mt-6 space-y-6">
                {event.disputed.map((d) => (
                  <div key={d.claim}>
                    <dt className="font-serif text-xl text-amber-100">{d.claim}</dt>
                    <dd className="mt-2 max-w-[66ch] text-sm leading-relaxed text-parchment/80">{d.note}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>

        <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start" aria-label="Connections">
          <div className="plaque p-6">
            <h2 className="eyebrow">Place in time</h2>
            <ul className="mt-5 space-y-4 text-sm">
              {decade && (
                <li>
                  <Link href={`/decades/${decade.slug}`} className="group block">
                    <span className="block text-xs text-dim">The decade</span>
                    <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">
                      The {decade.slug}: {decade.title}
                    </span>
                  </Link>
                </li>
              )}
              {year >= site.firstYear && year <= site.lastYear && (
                <li>
                  <Link href={`/time-machine/${year}`} className="group block">
                    <span className="block text-xs text-dim">The year</span>
                    <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">
                      The world in {year}
                    </span>
                  </Link>
                </li>
              )}
              {dayKey && (
                <li>
                  <Link href={`/on-this-day/${daySlug(dayKey)}`} className="group block">
                    <span className="block text-xs text-dim">The date</span>
                    <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">
                      Also on this day
                    </span>
                  </Link>
                </li>
              )}
              {mapHref && place && (
                <li>
                  <Link href={mapHref} className="group block">
                    <span className="block text-xs text-dim">The place</span>
                    <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">{place.name.split(",")[0]} on the Atlas</span>
                  </Link>
                </li>
              )}
              <li>
                <Link href={`/connections?at=event:${slug}`} className="group block">
                  <span className="block text-xs text-dim">The web around it</span>
                  <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">What led here, and what followed</span>
                </Link>
              </li>
              {tech && (
                <li>
                  <Link href={`/technology/${tech.slug}`} className="group block">
                    <span className="block text-xs text-dim">Technology museum</span>
                    <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">{tech.name}</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {linkedPeople.length > 0 && (
            <div>
              <h2 className="eyebrow">People</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {linkedPeople.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/people/${p.slug}`} className="group block py-3.5">
                      <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">{p.name}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-dim">{p.epithet}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="eyebrow">Filed under</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {event.categories.map((c) => (
                <li key={c}>
                  <Link
                    href={`/timeline?category=${c}`}
                    className="inline-block border border-line px-3 py-1.5 text-xs text-parchment/85 hover:border-gold hover:text-gold-bright"
                  >
                    {categoryMeta[c].plural}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {meanwhile.length > 0 && (
        <section aria-labelledby="meanwhile" className="mt-24 border-y border-line bg-ink-950/60 py-16" data-testid="meanwhile">
          <div className="container-page">
            <p className="eyebrow">The same year, elsewhere</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
              <h2 id="meanwhile" className="display text-4xl text-parchment md:text-5xl">
                Meanwhile, in {year}
              </h2>
              <Link href={`/time-machine/${year}`} className="link-gold text-sm">
                The whole of {year}
              </Link>
            </div>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {meanwhile.map((group) => (
                <div key={group.label} className="border-t border-line-strong pt-4">
                  <dt className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-copper-bright">{group.label}</dt>
                  {group.lines.map((line) => (
                    <dd key={line} className="mt-3 font-serif text-xl leading-snug text-parchment/90">
                      {line}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="container-page mt-24">
          <p className="eyebrow">Connected history</p>
          <h2 id="related" className="display mt-3 text-4xl text-parchment">
            Related events
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 3).map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        </section>
      )}

      <JourneyThread kind="event" id={event.slug} />

      <div className="container-page mt-24">
        <References references={event.references} />
      </div>

      <nav aria-label="Chronological navigation" className="container-page mt-16 grid gap-px border border-line bg-line sm:grid-cols-2">
        {previous ? (
          <Link href={`/events/${previous.slug}`} className="group bg-ink-900 p-6 transition-colors hover:bg-ink-850 md:p-8">
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-dim">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Earlier · {previous.date.slice(0, 4)}
            </span>
            <span className="mt-3 block font-serif text-2xl text-parchment group-hover:text-gold-bright">
              {previous.title}
            </span>
          </Link>
        ) : (
          <span className="bg-ink-900" />
        )}
        {next ? (
          <Link href={`/events/${next.slug}`} className="group bg-ink-900 p-6 text-right transition-colors hover:bg-ink-850 md:p-8">
            <span className="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.18em] text-dim">
              Later · {next.date.slice(0, 4)} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-3 block font-serif text-2xl text-parchment group-hover:text-gold-bright">{next.title}</span>
          </Link>
        ) : (
          <span className="bg-ink-900" />
        )}
      </nav>
    </article>
  );
}
