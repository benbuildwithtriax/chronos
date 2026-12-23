import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ImageCredit } from "@/components/archive-figure";
import { EventCard } from "@/components/event-card";
import { Reveal } from "@/components/motion";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { AfricaAtlas } from "@/components/atlas/africa-atlas";
import mapMeta from "@/content/world-map.generated.json";
import { atlasStates } from "@/lib/atlas";
import { civilizations, events, getImage, getJourney } from "@/lib/content";
import { AFRICA_BOX, MAP } from "@/lib/geo";

export const metadata: Metadata = {
  title: "Africa Through Time",
  description: "Five thousand years of African history: Egypt and Kush, Aksum, Ghana, Mali, Songhai, Ife, Benin, Oyo, Great Zimbabwe, the Swahili coast, Ethiopia, Sokoto, and the modern continent.",
  alternates: { canonical: "/africa" },
};

const fmt = (y: number) => (y < 0 ? `${-y} BCE` : `${y}`);

export default function AfricaPage() {
  const nigeria = events.filter((e) => e.nigeria);
  const africa = events.filter((e) => !e.nigeria && e.region === "africa");
  const nigeriaJourney = getJourney("nigeria-making-of-a-nation");
  const freedomJourney = getJourney("africa-wins-its-freedom");

  return (
    <>
      <PageHero
        eyebrow="Africa through time"
        title={
          <>
            A continent’s history, <em className="text-gold-bright">on its own terms</em>
          </>
        }
        lede="African history did not begin with colonial rule and is not only a story of conflict. This gallery starts five thousand years back, with kingdoms, trading cities, scholars and artists, and follows the thread to the present."
        trail={[{ label: "Africa through time", href: "/africa" }]}
      />
      <section aria-labelledby="where-when" id="atlas" className="container-page mb-24">
        <SectionHeading
          id="where-when"
          eyebrow="Where and when"
          title="Five thousand years on one map"
          lede="Move the year to see which states and trading worlds were under way together. Choose one to find its capitals and towns."
          action={
            <Link href="/atlas?view=africa" className="link-gold text-sm">
              Africa since 1900, on the Atlas
            </Link>
          }
        />
        <div className="mt-12">
          <AfricaAtlas states={atlasStates()} box={AFRICA_BOX} map={{ land: MAP.land, rivers: MAP.rivers }} rivers={mapMeta.rivers} />
        </div>
      </section>
      <div className="container-page">
        <SectionHeading
          eyebrow="Before the modern era"
          title="Kingdoms, empires and trading worlds"
          lede="Fourteen histories, ordered by when each began. Every one separates what is well established from what historians still argue about, and says where the evidence is thin."
        />
        <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2" data-testid="civilization-list">
          {civilizations.map((c) => {
            const image = getImage(`civilization:${c.slug}`);
            return (
              <Reveal as="li" key={c.slug} className="flex flex-col bg-ink-900">
                <Link href={`/africa/${c.slug}`} className="group flex flex-1 flex-col p-7 transition-colors hover:bg-ink-850 md:p-9">
                  {image && (
                    <span className="relative mb-6 block aspect-[16/9] overflow-hidden bg-ink-800">
                      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="photo photo-zoom object-cover" />
                    </span>
                  )}
                  <span className="text-[0.68rem] uppercase tracking-[0.2em] text-copper-bright">
                    {c.region} · {c.period}
                  </span>
                  <span className="display mt-3 text-3xl text-parchment group-hover:text-gold-bright md:text-4xl">{c.name}</span>
                  <span className="mt-3 leading-relaxed text-muted">{c.summary}</span>
                  <span className="mt-auto flex items-center justify-between gap-4 pt-6 text-xs text-dim">
                    <span>Today: {c.modernCountries.slice(0, 4).join(", ")}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
                {/* Credit sits outside the card link: a link cannot contain another link. */}
                {image && (
                  <p className="px-7 pb-4 text-[0.65rem] text-dim md:px-9">
                    <ImageCredit image={image} />
                  </p>
                )}
              </Reveal>
            );
          })}
        </ol>

        {/* When each began, on one scale */}
        <div className="mt-16 hidden md:block" aria-hidden="true">
          <p className="text-xs uppercase tracking-[0.18em] text-dim">When each history begins</p>
          <div className="relative mt-10 h-px bg-line-strong">
            {civilizations.map((c, i) => {
              // Compress the ancient span so medieval entries stay legible.
              const pos = c.startYear < 0 ? ((c.startYear + 3100) / 3100) * 22 : 22 + (c.startYear / 1900) * 78;
              return (
                <span key={c.slug} className="absolute -top-1" style={{ left: `${pos}%` }}>
                  <span className="block h-2 w-2 rotate-45 border border-gold bg-ink-900" />
                  <span className={`absolute left-1 whitespace-nowrap text-[0.62rem] text-dim ${i % 2 ? "top-4" : "-top-6"}`}>{fmt(c.startYear)}</span>
                </span>
              );
            })}
          </div>
          <p className="mt-10 text-[0.68rem] text-dim">Scale compressed before year 1. Start dates are approximate; see each history for how they are known.</p>
        </div>

        <section className="mt-28" aria-labelledby="ng-h">
          <SectionHeading
            id="ng-h"
            eyebrow="Nigeria"
            title="Nigeria in the modern archive"
            lede={`${nigeria.length} events, from the 1914 amalgamation to the present: politics, war and recovery, but also music, film, literature, sport and technology.`}
            action={
              nigeriaJourney && (
                <Link href={`/journeys/${nigeriaJourney.slug}`} className="btn btn-ghost">
                  Follow the journey <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )
            }
          />
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {nigeria.map((e) => (
              <EventCard key={e.slug} event={e} variant="compact" />
            ))}
          </div>
        </section>

        <section className="mt-28" aria-labelledby="af-h">
          <SectionHeading
            id="af-h"
            eyebrow="The continent"
            title="Africa in the modern archive"
            lede={`${africa.length} more events across the continent since 1900.`}
            action={
              freedomJourney && (
                <Link href={`/journeys/${freedomJourney.slug}`} className="btn btn-ghost">
                  Africa wins its freedom <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )
            }
          />
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {africa.map((e) => (
              <EventCard key={e.slug} event={e} variant="compact" />
            ))}
          </div>
          <p className="mt-10">
            <Link href="/timeline?region=africa" className="btn btn-ghost">
              Open these on the timeline <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}
