import { ArrowRight, FlaskConical } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArchiveFigure, Backdrop, ImageCredit } from "@/components/archive-figure";
import { EventCard } from "@/components/event-card";
import { JsonLd } from "@/components/json-ld";
import { Enter, Reveal } from "@/components/motion";
import { TodayInHistory } from "@/components/on-this-day";
import { SectionHeading } from "@/components/page-hero";
import { AfricaThroughTime, AnotherJourney, AtlasTeaser, ConnectionsTeaser, EverydayLifeTeaser, FeaturedJourney, PeopleSpotlight } from "@/components/home-sections";
import { TimeNavigator } from "@/components/time-navigator";
import { YearForm } from "@/components/year-form";
import { compactCalendar } from "@/lib/calendar-compact";
import {
  availableYears,
  categoryMeta,
  categoryOrder,
  decades,
  eras,
  events,
  getEvent,
  getImage,
  getYear,
  techCategories,
  whatIfScenarios,
} from "@/lib/content";
import { decadeTheme, eraAccent } from "@/lib/decade-themes";
import { site } from "@/lib/site";
import type { HistoricalEvent } from "@/lib/types";

const FEATURED = [
  "nigerian-independence",
  "apollo-11-moon-landing",
  "festac-77",
  "release-of-nelson-mandela",
  "eradication-of-smallpox",
  "launch-of-m-pesa",
  "invention-of-the-world-wide-web",
];

/** The decade the homepage opens on: the one the archive is built around. */
const LEAD_DECADE = "1960s";

export default function HomePage() {
  const leadDecade = decades.find((d) => d.slug === LEAD_DECADE) ?? decades[0];
  const leadImage = leadDecade && getImage(`decade:${leadDecade.slug}`);
  const techImage = techCategories.flatMap((c) => c.items).map((item) => getImage(`tech:${item.id}`)).find(Boolean);
  const hero = getImage("home:hero");
  const headlines: Record<number, string> = {};
  for (const y of availableYears) {
    const first = getYear(y)?.world[0];
    if (first) headlines[y] = first;
  }
  const featured = FEATURED.map(getEvent).filter((e): e is HistoricalEvent => Boolean(e));
  const [lead, ...rest] = featured;
  const counts = new Map(categoryOrder.map((c) => [c, events.filter((e) => e.categories.includes(c)).length]));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          alternateName: site.title,
          description: site.description,
          url: site.url,
          inLanguage: "en-GB",
          potentialAction: {
            "@type": "SearchAction",
            target: `${site.url}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />

      {/* ── The portal ── */}
      <section id="top" className="group relative isolate flex min-h-dvh items-center overflow-hidden">
        <Backdrop image={hero} priority />
        {!hero && (
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgb(201_165_92/0.14),transparent_60%)]" aria-hidden="true" />
        )}
        <div className="container-page relative w-full pb-16 pt-28 lg:pb-24 lg:pt-32">
          <Enter>
            <TimeNavigator
              min={site.firstYear}
              max={site.lastYear}
              initial={1960}
              headlines={headlines}
              decades={decades.map((d) => {
                const theme = decadeTheme(d.slug);
                return { slug: d.slug, startYear: d.startYear, title: d.title, mood: theme.mood, accent: theme.accent };
              })}
            >
              <p className="eyebrow">The internet time machine</p>
              <h1 className="display mt-4 text-balance text-[2.6rem] leading-[1.02] text-parchment sm:text-6xl xl:text-7xl">
                Turn the dial. Step into <em className="font-normal text-gold-bright">any year</em> of the modern world.
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-parchment/85 sm:text-lg">
                An interactive museum of history. Move the hand through {site.lastYear - site.firstYear + 1} years, from
                Lagos to the Moon, and open the door on any one of them.
              </p>
            </TimeNavigator>
          </Enter>
        </div>
        {hero && (
          <p className="absolute bottom-3 right-5 hidden max-w-md text-right text-[0.65rem] text-parchment/50 lg:block">
            {hero.caption} <ImageCredit image={hero} />
          </p>
        )}
      </section>

      {/* ── Featured journey ── */}
      <FeaturedJourney slug="nigeria-making-of-a-nation" />

      {/* ── The atlas ── */}
      <AtlasTeaser />

      {/* ── Decades ── */}
      <section aria-labelledby="decades-h" className="container-page mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="decades-h"
            eyebrow="The decade explorer"
            title="Thirteen decades, each its own world"
            lede="World events, Africa, Nigeria, technology, music, fashion and everyday life. Choose a door."
            action={
              <Link href="/decades" className="link-gold text-sm">
                All decades
              </Link>
            }
          />
        </Reveal>
        {/* One decade opened wide, then the whole century as an index you can read down. */}
        {leadDecade && (
          <div style={{ "--accent": decadeTheme(leadDecade.slug).accent } as CSSProperties}>
          <Reveal className="mt-12 grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {leadImage && <ArchiveFigure image={leadImage} aspect="aspect-[3/2]" sizes="(min-width: 1024px) 55vw, 100vw" />}
            <div className={leadImage ? "lg:pb-10" : "lg:col-span-2"}>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                {leadDecade.startYear} – {leadDecade.startYear + 9}
              </p>
              <Link href={`/decades/${leadDecade.slug}`} className="group mt-2 block">
                <span className="display block text-[5.5rem] leading-[0.85] text-accent sm:text-[8rem]">{leadDecade.slug}</span>
                <span className="display mt-4 block text-balance text-4xl text-parchment transition-colors group-hover:text-accent md:text-5xl">{leadDecade.title}</span>
              </Link>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-parchment/80">{leadDecade.tagline}</p>
              <Link href={`/decades/${leadDecade.slug}`} className="group mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
                Enter the {leadDecade.slug} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          </div>
        )}
        <ol className="mt-14 gap-x-16 border-t border-line-strong md:columns-2" aria-label="Decades, from the 1900s to the present">
          {decades.map((d) => {
            const theme = decadeTheme(d.slug);
            return (
              <li key={d.slug} className="break-inside-avoid border-b border-line" style={{ "--accent": theme.accent } as CSSProperties}>
                <Link href={`/decades/${d.slug}`} className="group grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-baseline gap-x-5 py-5 sm:grid-cols-[8rem_minmax(0,1fr)_auto]">
                  <span className="display text-4xl text-accent sm:text-5xl">{d.slug}</span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight text-parchment transition-colors group-hover:text-accent">{d.title}</span>
                    <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-dim">{theme.mood}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 self-center text-dim transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ── Today ── */}
      <section aria-labelledby="today-h" className="container-page mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="today-h"
            eyebrow="A day in history"
            title="What happened on this date"
            lede="A daily discovery from the calendar. Only moments whose exact date is securely documented."
            action={
              <Link href="/on-this-day" className="link-gold text-sm">
                Browse the calendar
              </Link>
            }
          />
        </Reveal>
        <div className="mt-12">
          <TodayInHistory calendar={compactCalendar(4)} />
        </div>
      </section>

      {/* ── Africa and Nigeria ── */}
      <AfricaThroughTime />

      {/* ── Connections ── */}
      <ConnectionsTeaser slug="nigerian-independence" />

      {/* ── Featured discoveries ── */}
      {lead && (
        <section aria-labelledby="featured-h" className="container-page mt-24 md:mt-32">
          <Reveal>
            <SectionHeading
              id="featured-h"
              eyebrow="Featured discoveries"
              title="Turning points worth an evening"
              lede="Each account gives the background, what happened, why it mattered, what followed, and where historians disagree."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-14 lg:grid-cols-2">
            <Reveal>
              <EventCard event={lead} variant="feature" sizes="(min-width: 1024px) 50vw, 100vw" />
            </Reveal>
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
              {rest.slice(0, 4).map((e, i) => (
                <Reveal key={e.slug} delay={i * 0.05}>
                  <EventCard event={e} sizes="(min-width: 1024px) 25vw, 50vw" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Timeline by theme ── */}
      <section aria-labelledby="timeline-h" className="mt-24 border-y border-line bg-ink-950/60 py-20 md:mt-32 md:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow">World events timeline</p>
            <h2 id="timeline-h" className="display mt-3 text-balance text-4xl text-parchment md:text-5xl">
              Follow one thread through the century
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {events.length} events in order. Filter the whole record down to a single theme.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {categoryOrder.map((c) => (
                <li key={c}>
                  <Link
                    href={`/timeline?category=${c}`}
                    className="inline-flex items-center gap-2 border border-line px-3.5 py-2 text-xs text-parchment/85 transition-colors hover:border-gold hover:text-gold-bright"
                  >
                    {categoryMeta[c].plural}
                    <span className="tabular-nums text-dim">{counts.get(c)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/timeline" className="btn btn-ghost mt-10">
              Open the full timeline <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <ol>
              {events
                .filter((_, i) => i % Math.max(1, Math.floor(events.length / 9)) === 0)
                .slice(0, 9)
                .map((e) => (
                  <li key={e.slug}>
                    <EventCard event={e} variant="compact" />
                  </li>
                ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ── Technology ── */}
      <section aria-labelledby="tech-h" className="container-page mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="tech-h"
            eyebrow="Technology evolution"
            title="How the machines grew up"
            lede="Seven galleries. Walk each in order, then put any two generations side by side."
            action={
              <Link href="/technology" className="link-gold text-sm">
                Enter the museum
              </Link>
            }
          />
        </Reveal>
        {/* A photograph of the first machine beside a ruled list of the seven galleries. */}
        <div className={`mt-12 grid gap-x-16 gap-y-10 ${techImage ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""}`}>
          {techImage && (
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <ArchiveFigure image={techImage} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 38vw, 100vw" />
            </Reveal>
          )}
          <ol className="border-t border-line-strong">
            {techCategories.map((c, i) => {
              const first = c.items[0];
              const last = c.items[c.items.length - 1];
              return (
                <Reveal as="li" key={c.slug} delay={Math.min(i, 4) * 0.04} className="border-b border-line">
                  <Link href={`/technology/${c.slug}`} className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-6 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline">
                    <span className="font-serif text-xl tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="display block text-4xl text-parchment transition-colors group-hover:text-gold-bright md:text-5xl">{c.name}</span>
                      <span className="mt-2 block leading-relaxed text-muted">
                        {first.name} to {last.name}
                      </span>
                    </span>
                    <span className="col-start-2 mt-2 text-xs uppercase tracking-[0.18em] tabular-nums text-dim sm:col-start-3 sm:mt-0">
                      {first.year} → {last.year}
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── Everyday life ── */}
      <EverydayLifeTeaser />

      {/* ── Time machine + What if ── */}
      <section className="container-page mt-24 grid gap-y-16 border-t border-line-strong pt-14 md:mt-32 lg:grid-cols-2" aria-label="More experiences">
        <Reveal className="lg:pr-14">
          <p className="eyebrow">Personal time machine</p>
          <h2 className="display mt-3 text-balance text-4xl text-parchment md:text-5xl">The year you were born</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            The headlines, the music, the machines and the people who share your year, on one page you can share.
          </p>
          <div className="mt-9">
            <YearForm min={site.firstYear} max={site.lastYear} />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col border-dashed border-fuchsia-300/35 max-lg:border-t max-lg:pt-14 lg:border-l lg:pl-14">
          <p className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-fuchsia-200">
            <FlaskConical className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> What if? · Clearly labelled speculation
          </p>
          <h2 className="display mt-3 text-balance text-4xl text-parchment md:text-5xl">The roads not taken</h2>
          <ul className="mt-8 flex-1 divide-y divide-dashed divide-fuchsia-300/25 border-y border-dashed border-fuchsia-300/25">
            {whatIfScenarios.slice(0, 4).map((s) => (
              <li key={s.slug}>
                <Link href={`/what-if/${s.slug}`} className="group flex items-center justify-between gap-4 py-4">
                  <span className="font-serif text-xl leading-snug text-parchment group-hover:text-gold-bright md:text-2xl">{s.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-dim group-hover:text-gold-bright" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/what-if" className="link-gold mt-8 self-start text-sm">
            All scenarios
          </Link>
        </Reveal>
      </section>

      {/* ── The long view ── */}
      <section aria-labelledby="eras-h" className="container-page mt-24 md:mt-32">
        <Reveal>
          <SectionHeading
            id="eras-h"
            eyebrow="The long view"
            title="From the first cities to the present"
            lede="Seven eras of world history, with Africa, Asia and the Americas where they belong: in the main story."
          />
        </Reveal>
        <ol className="mt-12 border-t border-line-strong">
          {eras.map((era, i) => (
            <li key={era.slug}>
              <Link
                href={`/eras/${era.slug}`}
                style={{ "--accent": eraAccent(era.slug) } as CSSProperties}
                className="group grid items-baseline gap-x-8 gap-y-1 border-b border-line py-6 transition-colors hover:border-accent md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,16rem)_2rem]"
              >
                <span className="font-serif text-xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-3xl text-parchment group-hover:text-accent md:text-4xl">{era.name}</span>
                <span className="text-sm text-muted">{era.range}</span>
                <ArrowRight className="hidden h-4 w-4 self-center text-dim group-hover:text-accent md:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* ── People ── */}
      <PeopleSpotlight slugs={["chinua-achebe", "wangari-maathai", "katherine-johnson"]} />

      <AnotherJourney years={[1914, 1945, 1960, 1977, 1989, 1999, 2007]} />
    </>
  );
}
