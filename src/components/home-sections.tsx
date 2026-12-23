import { ArrowRight, Compass, Waypoints } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { atlasPoints } from "@/lib/atlas";
import { civilizations, events, eventYear, getEvent, getImage, getJourney, getPerson, journeys, journeysThrough, lifeFeatures, people } from "@/lib/content";
import { MAP, MAP_VIEWS } from "@/lib/geo";
import { ImageCredit } from "./archive-figure";
import { Reveal } from "./motion";
import { SectionHeading } from "./page-hero";

/** The featured journey: a horizontal route of stops, each with the reason it follows the last. */
export function FeaturedJourney({ slug }: { slug: string }) {
  const journey = getJourney(slug);
  if (!journey) return null;
  const stops = journey.stops;
  return (
    <section aria-labelledby="journey-h" className="mt-24 border-y border-line bg-ink-950/60 py-20 md:mt-32 md:py-24" data-testid="featured-journey">
      <div className="container-page">
        <Reveal>
          <p className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
            <Waypoints className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> Featured journey · {stops.length} stops
          </p>
          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="journey-h" className="display max-w-3xl text-balance text-5xl text-parchment md:text-6xl">
                {journey.title}
              </h2>
              <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">{journey.summary}</p>
            </div>
            <Link href={`/journeys/${journey.slug}`} className="btn btn-primary shrink-0">
              Begin the journey <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
      <div className="container-page">
      <div className="mt-12 overflow-x-auto pb-4 [scrollbar-width:thin]" tabIndex={0} role="region" aria-label={`Stops on the journey: ${journey.title}`}>
        <ol className="flex w-max min-w-full pt-1.5">
          {stops.map((s, i) => (
            <li key={`${s.step.kind}-${s.step.ref}`} className="relative w-60 shrink-0 border-t border-line-strong pr-8 pt-6">
              <span className="absolute -top-[0.3rem] left-0 h-2.5 w-2.5 rotate-45 border border-gold bg-ink-950" aria-hidden="true" />
              <Link href={s.href} className="group block">
                <span className="font-serif text-lg text-gold">{s.when}</span>
                <span className="mt-1 block font-serif text-2xl leading-tight text-parchment group-hover:text-gold-bright">{s.title}</span>
                <span className="mt-3 line-clamp-4 block text-sm leading-relaxed text-muted">{s.step.link}</span>
                <span className="sr-only"> (stop {i + 1})</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
      </div>
      <div className="container-page mt-10">
        <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
          <li className="text-xs uppercase tracking-[0.18em] text-dim">More journeys</li>
          {journeys
            .filter((j) => j.slug !== slug)
            .map((j) => (
              <li key={j.slug}>
                <Link href={`/journeys/${j.slug}`} className="font-serif text-xl text-parchment/80 hover:text-gold-bright">
                  {j.short}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

/** Africa and Nigeria: the deep past on the left, the modern Nigerian record on the right. */
export function AfricaThroughTime() {
  const image = getImage("event:festac-77") ?? getImage("event:nigerian-independence");
  const nigeria = events.filter((e) => e.nigeria);
  const picks = ["mali-empire", "benin-kingdom", "kush-and-nubia", "oyo-empire", "swahili-coast", "sokoto-caliphate"]
    .map((s) => civilizations.find((c) => c.slug === s))
    .filter((c) => c !== undefined)
    .sort((a, b) => a.startYear - b.startYear);
  return (
    <section aria-labelledby="africa-h" className="container-page mt-24 md:mt-32" data-testid="home-africa">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Africa and Nigeria through time</p>
          <h2 id="africa-h" className="display mt-3 text-balance text-5xl text-parchment md:text-6xl">
            Five thousand years, <em className="text-gold-bright">not one century</em>
          </h2>
          <p className="mt-5 max-w-xl text-pretty leading-relaxed text-muted">
            Long before any colonial border, there were Nubian pharaohs, the gold of Mali, the bronze casters of Benin and the scholars of
            Timbuktu. CHRONOS tells that history first, and keeps Africa in the main story all the way to the present.
          </p>
          {image && (
            <figure className="mt-8">
              <div className="relative aspect-[16/10] overflow-hidden border border-line">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="photo object-cover" />
              </div>
              <figcaption className="mt-2 text-[0.68rem] leading-relaxed text-dim">
                {image.caption} <ImageCredit image={image} />
              </figcaption>
            </figure>
          )}
        </Reveal>
        <Reveal delay={0.08}>
          <ol className="border-t border-line-strong">
            {picks.map((c) => (
              <li key={c.slug} className="border-b border-line">
                <Link href={`/africa/${c.slug}`} className="group grid gap-x-6 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline">
                  <span className="text-xs text-copper-bright">{c.period}</span>
                  <span className="font-serif text-2xl leading-tight text-parchment group-hover:text-gold-bright md:text-3xl">{c.name}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/africa" className="btn btn-primary">
              All {civilizations.length} histories <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/journeys/nigeria-making-of-a-nation" className="btn btn-ghost">
              Nigeria: the making of a nation
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted">
            In the modern archive: {events.filter((e) => e.region === "africa").length} African events since 1900, {nigeria.length} of them Nigerian.{" "}
            <Link href="/timeline?nigeria=1" className="link-gold">
              See Nigeria on the timeline
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Everyday life: the questions themselves are the design. */
export function EverydayLifeTeaser() {
  const picks = ["lagos-1960", "communication-before-mobile-phones", "travel-between-nigerian-cities-1975", "household-1980", "school-in-colonial-west-africa"]
    .map((s) => lifeFeatures.find((f) => f.slug === s))
    .filter((f) => f !== undefined);
  return (
    <section aria-labelledby="life-h" className="container-page mt-24 md:mt-32" data-testid="home-life">
      <Reveal>
        <SectionHeading
          id="life-h"
          eyebrow="Everyday life"
          title="Not only what happened. What was it like?"
          lede="How people cooked, travelled, learned and kept in touch, with documented fact kept apart from the general picture."
          action={
            <Link href="/everyday-life" className="link-gold text-sm">
              All {lifeFeatures.length} features
            </Link>
          }
        />
      </Reveal>
      <ul className="mt-10 grid gap-px border border-line bg-line md:grid-cols-6">
        {picks.map((f, i) => (
          <li key={f.slug} className={`bg-ink-900 ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
            <Link href={`/everyday-life/${f.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-ink-850 md:p-8">
              <span className="font-serif text-xl text-gold-deep">{f.period}</span>
              <span className={`display mt-3 text-parchment group-hover:text-gold-bright ${i < 2 ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}>{f.question}</span>
              <span className="mt-auto pt-5 text-xs text-dim">{f.place}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Closing invitation: the visitor should never reach a dead end. */
export function AnotherJourney({ years }: { years: number[] }) {
  return (
    <section aria-labelledby="again-h" className="container-page mt-28 text-center md:mt-40" data-testid="home-invitation">
      <Reveal>
        <p className="eyebrow">Where next?</p>
        <h2 id="again-h" className="display mx-auto mt-4 max-w-4xl text-balance text-5xl text-parchment md:text-7xl">
          Every year is a door. <em className="text-gold-bright">Open another.</em>
        </h2>
        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {years.map((y) => (
            <li key={y}>
              <Link href={`/time-machine/${y}`} className="block border border-line-strong px-5 py-3 font-serif text-2xl text-parchment hover:border-gold hover:text-gold-bright">
                {y}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="#top" className="btn btn-primary">
            Back to the Time Navigator
          </a>
          <Link href="/search" className="btn btn-ghost">
            Ask the archive a question
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/** The Atlas, shown as the thing itself: every placed event on a small map, with the Africa band beside it. */
export function AtlasTeaser() {
  const points = atlasPoints();
  const placed = points.reduce((n, p) => n + p.events.length, 0);
  const busiest = points.slice(0, 4);
  const [x, y, w, h] = MAP_VIEWS[0].box;
  return (
    <section aria-labelledby="atlas-h" className="relative isolate overflow-hidden border-b border-line bg-ink-950" data-testid="home-atlas">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16 lg:py-24">
        <Reveal>
          <p className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
            <Compass className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> The atlas
          </p>
          <h2 id="atlas-h" className="display mt-3 text-balance text-5xl text-parchment md:text-6xl">
            History has an <em className="text-gold-bright">address</em>
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted">
            {placed} events marked where they happened. Run the years forward and watch a century fill the map, or see which African kingdoms shared
            the world five hundred years ago.
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {busiest.map((p) => (
              <li key={p.key}>
                <Link href={`/atlas?place=${p.key}`} className="group flex items-baseline justify-between gap-4 border-b border-line py-2">
                  <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">{p.name}</span>
                  <span className="text-xs tabular-nums text-dim">
                    {p.events.length} {p.events.length === 1 ? "event" : "events"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/atlas" className="btn btn-primary">
              Open the atlas <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/atlas#africa-before-1900" className="btn btn-ghost">
              Africa before 1900
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <Link href="/atlas" aria-label="Open the atlas" className="group block">
            <svg viewBox={`${x} ${y} ${w} ${h}`} className="block w-full" aria-hidden="true">
              <use href={MAP.land} fill="#211f1a" stroke="#c9a55c" strokeOpacity="0.4" strokeWidth="0.5" strokeLinejoin="round" />
              {points.map((p) => (
                <circle
                  key={p.key}
                  cx={p.x}
                  cy={p.y}
                  r={2.6 + Math.sqrt(p.events.length) * 1.9}
                  fill="#d6956d"
                  fillOpacity="0.55"
                  stroke="#e3c98b"
                  strokeOpacity="0.7"
                  strokeWidth="0.6"
                  className="transition-[fill-opacity] duration-700 group-hover:[fill-opacity:0.85]"
                />
              ))}
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** The connections engine in miniature: one event with what the archive places before and after it. */
export function ConnectionsTeaser({ slug }: { slug: string }) {
  const focus = getEvent(slug);
  if (!focus) return null;
  const year = eventYear(focus);
  const linked = [
    ...focus.related.map(getEvent),
    ...events.filter((e) => e.related.includes(slug)),
    ...journeysThrough("event", slug).flatMap((t) => [t.previous, t.next].map((s) => (s?.step.kind === "event" ? getEvent(s.step.ref) : undefined))),
  ].filter((e): e is NonNullable<typeof e> => Boolean(e) && e!.slug !== slug);
  const unique = [...new Map(linked.map((e) => [e.slug, e])).values()].sort((a, b) => eventYear(a) - eventYear(b));
  const before = unique.filter((e) => eventYear(e) < year).slice(-3);
  const after = unique.filter((e) => eventYear(e) >= year).slice(0, 4);
  const item = (e: (typeof unique)[number], align: string) => (
    <li key={e.slug}>
      <Link href={`/connections?at=event:${e.slug}`} className={`group block border border-line bg-ink-900 p-4 transition-colors hover:border-gold ${align}`}>
        <span className="block text-xs tabular-nums text-gold">{eventYear(e)}</span>
        <span className="mt-1 block font-serif text-xl leading-snug text-parchment group-hover:text-gold-bright">{e.title}</span>
      </Link>
    </li>
  );
  return (
    <section aria-labelledby="conn-h" className="container-page mt-24 md:mt-32" data-testid="home-connections">
      <Reveal>
        <SectionHeading
          id="conn-h"
          eyebrow="The connections engine"
          title="Nothing in history happens alone"
          lede="Put any event, person or kingdom at the centre and follow the links outward: what led to it, what it led to, and the shortest chain to anything else."
          action={
            <Link href="/connections" className="link-gold text-sm">
              Explore the connections
            </Link>
          }
        />
      </Reveal>
      <Reveal delay={0.06} className="mt-12 grid items-center gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)_minmax(0,1fr)]">
        <ol className="space-y-3 lg:border-r lg:border-line-strong lg:pr-7" aria-label="What came before">
          {before.map((e) => item(e, "conn-item conn-before relative lg:text-right"))}
        </ol>
        <div className="lg:px-7">
          <Link href={`/connections?at=event:${slug}`} className="conn-focus group relative block border border-gold/60 bg-ink-850 p-7 text-center">
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-gold">{year}</span>
            <span className="display mt-2 block text-4xl text-parchment group-hover:text-gold-bright">{focus.title}</span>
            <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold">
              Start here <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </div>
        <ol className="space-y-3 lg:border-l lg:border-line-strong lg:pl-7" aria-label="What followed">
          {after.map((e) => item(e, "conn-item conn-after relative"))}
        </ol>
      </Reveal>
    </section>
  );
}

/** Three lives in portrait, then everyone else by name. */
export function PeopleSpotlight({ slugs }: { slugs: string[] }) {
  const featured = slugs.map(getPerson).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <section aria-labelledby="people-h" className="container-page mt-24 md:mt-32" data-testid="home-people">
      <Reveal>
        <SectionHeading
          id="people-h"
          eyebrow="Lives in the archive"
          title="The people in the story"
          lede="Each profile sets a life against its century: what they did, and what the world did around them."
          action={
            <Link href="/people" className="link-gold text-sm">
              All {people.length} profiles
            </Link>
          }
        />
      </Reveal>
      <ul className="mt-12 grid gap-8 md:grid-cols-3">
        {featured.map((p, i) => {
          const portrait = getImage(`person:${p.slug}`);
          return (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <Link href={`/people/${p.slug}`} className="group block">
                {portrait && (
                  <span className="relative block aspect-[4/5] overflow-hidden bg-ink-800">
                    <Image src={portrait.src} alt={portrait.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="photo photo-zoom object-cover" />
                  </span>
                )}
                <span className="mt-5 block text-xs text-copper-bright">
                  {p.lifespan} · {p.country}
                </span>
                <span className="display mt-1 block text-4xl text-parchment group-hover:text-gold-bright">{p.name}</span>
                <span className="mt-2 block font-serif text-xl italic leading-snug text-parchment/75">{p.epithet}</span>
              </Link>
              {portrait && (
                <p className="mt-3 text-[0.65rem] leading-relaxed text-dim">
                  <ImageCredit image={portrait} />
                </p>
              )}
            </Reveal>
          );
        })}
      </ul>
      <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-8">
        {people
          .filter((p) => !slugs.includes(p.slug))
          .map((p) => (
            <li key={p.slug}>
              <Link href={`/people/${p.slug}`} className="font-serif text-xl text-parchment/70 transition-colors hover:text-gold-bright">
                {p.name}
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
