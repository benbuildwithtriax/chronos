import { ArrowRight, Waypoints } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { civilizations, events, getImage, getJourney, journeys, lifeFeatures } from "@/lib/content";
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
