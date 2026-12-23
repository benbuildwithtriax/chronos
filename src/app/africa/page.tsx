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
import { civilizations, events, eventYear, getDecade, getImage, getJourney } from "@/lib/content";
import type { HistoricalEvent } from "@/lib/types";
import { AFRICA_BOX, MAP } from "@/lib/geo";

export const metadata: Metadata = {
  title: "Africa Through Time",
  description: "Five thousand years of African history: Egypt and Kush, Aksum, Ghana, Mali, Songhai, Ife, Benin, Oyo, Great Zimbabwe, the Swahili coast, Ethiopia, Sokoto, and the modern continent.",
  alternates: { canonical: "/africa" },
};

const fmt = (y: number) => (y < 0 ? `${-y} BCE` : `${y}`);

/** Modern events as a ledger: the decade stands in the margin and its events read down beside it. */
function DecadeLedger({ list }: { list: HistoricalEvent[] }) {
  const groups = new Map<number, HistoricalEvent[]>();
  for (const e of list) {
    const d = Math.floor(eventYear(e) / 10) * 10;
    groups.set(d, [...(groups.get(d) ?? []), e]);
  }
  return (
    <div className="mt-12 border-b border-line-strong">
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
          <div className="gap-x-12 lg:columns-2">
            {items.map((e) => (
              <EventCard key={e.slug} event={e} variant="compact" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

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
        {/* When each began, on one scale */}
        <div className="mt-14 hidden md:block" aria-hidden="true">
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

        {/* A procession: number, the history in words, then its photograph, one rule apart. */}
        <ol className="mt-16 border-b border-line-strong" data-testid="civilization-list">
          {civilizations.map((c, i) => {
            const image = getImage(`civilization:${c.slug}`);
            const today = c.modernCountries.slice(0, 4).join(", ") + (c.modernCountries.length > 4 ? " and others" : "");
            return (
              <Reveal
                as="li"
                key={c.slug}
                className="grid gap-x-10 gap-y-6 border-t border-line-strong py-10 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,22rem)] md:py-14 lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,26rem)]"
              >
                <span className="display text-3xl tabular-nums text-gold/70 max-md:hidden" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.2em] text-copper-bright">{c.region}</p>
                  <h3 className="mt-3">
                    <Link href={`/africa/${c.slug}`} className="display text-4xl text-parchment hover:text-gold-bright md:text-5xl">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mt-3 font-serif text-xl italic text-parchment/85">{c.period}</p>
                  <p className="mt-5 max-w-[58ch] leading-relaxed text-muted">{c.summary}</p>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-xs">
                    <Link href={`/africa/${c.slug}`} className="group inline-flex items-center gap-2 uppercase tracking-[0.18em] text-gold" aria-label={`Read the history of ${c.name}`}>
                      Read the history <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <span className="text-dim">Today: {today}</span>
                  </p>
                </div>
                {image && (
                  <div className="max-md:order-first">
                    <Link href={`/africa/${c.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden bg-ink-800">
                      <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 416px, (min-width: 768px) 352px, 100vw" className="photo photo-zoom object-cover" />
                    </Link>
                    <p className="mt-3 text-[0.65rem] leading-relaxed text-dim">
                      <span className="text-muted">{image.alt} </span>
                      <ImageCredit image={image} />
                    </p>
                  </div>
                )}
              </Reveal>
            );
          })}
        </ol>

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
          <DecadeLedger list={nigeria} />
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
          <DecadeLedger list={africa} />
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
