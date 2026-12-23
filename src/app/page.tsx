import { ArrowRight, FlaskConical } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Backdrop, ImageCredit } from "@/components/archive-figure";
import { DecadeTile } from "@/components/decade-tile";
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

/** The earliest exhibit in a gallery that has a photograph, behind the tile. Decorative. */
function TechBackdrop({ ids }: { ids: string[] }) {
  const image = ids.map((id) => getImage(`tech:${id}`)).find(Boolean);
  if (!image) return null;
  return (
    <>
      <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="photo photo-zoom -z-20 object-cover opacity-45 transition-opacity duration-700 group-hover:opacity-65" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/75 to-ink-950/40" aria-hidden="true" />
    </>
  );
}

export default function HomePage() {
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
        <div className="no-scrollbar -mx-5 mt-12 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0" tabIndex={0} role="region" aria-label="Decades">
          <ol className="flex w-max gap-4 lg:grid lg:w-auto lg:grid-cols-4">
            {[...decades].reverse().map((d, i) => (
              <li key={d.slug} className={`w-64 shrink-0 lg:w-auto ${i === 0 || i >= decades.length - 2 ? "lg:col-span-2" : ""}`}>
                <DecadeTile decade={d} className="h-full" />
              </li>
            ))}
          </ol>
        </div>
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
        <ol className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {techCategories.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 4) * 0.04} className={`bg-ink-900 ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <Link href={`/technology/${c.slug}`} className="group relative isolate flex h-full min-h-[15rem] flex-col justify-between overflow-hidden p-6">
                <TechBackdrop ids={c.items.map((item) => item.id)} />
                <span className="flex items-baseline justify-between text-xs text-parchment/70">
                  <span className="font-serif text-lg text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="tabular-nums">
                    {c.items[0].year} → {c.items[c.items.length - 1].year}
                  </span>
                </span>
                <span>
                  <span className="display block text-3xl text-parchment group-hover:text-gold-bright">{c.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-parchment/75">
                    {c.items[0].name} to {c.items[c.items.length - 1].name}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
          <li className="hidden bg-ink-900 lg:block">
            <Link href="/technology" className="group flex h-full min-h-[15rem] flex-col justify-end p-6 hover:bg-ink-850">
              <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold">
                All galleries <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ol>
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
