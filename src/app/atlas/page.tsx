import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AfricaAtlas } from "@/components/atlas/africa-atlas";
import { WorldAtlas } from "@/components/atlas/world-atlas";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Enter, Reveal } from "@/components/motion";
import { atlasPoints, atlasStates, atlasUnplaced } from "@/lib/atlas";
import { categoryMeta, categoryOrder, events } from "@/lib/content";
import { AFRICA_BOX, MAP, MAP_VIEWS } from "@/lib/geo";
import mapMeta from "@/content/world-map.generated.json";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Atlas: History on the Map",
  description:
    "An interactive historical atlas. Watch the events of 1900 to today appear where they happened, and see which African kingdoms and trading cities existed together across five thousand years.",
  alternates: { canonical: "/atlas" },
};

export default function AtlasPage() {
  const points = atlasPoints();
  const placed = points.reduce((n, p) => n + p.events.length, 0);
  const states = atlasStates();

  return (
    <>
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgb(93_125_143/0.16),transparent_60%)]" aria-hidden="true" />
        <div className="container-page pb-10 pt-32 md:pt-40">
          <Breadcrumbs trail={[{ label: "Atlas", href: "/atlas" }]} className="mb-8" />
          <Enter>
            <p className="eyebrow">The atlas</p>
            <h1 className="display mt-4 max-w-4xl text-balance text-5xl text-parchment sm:text-6xl lg:text-7xl">
              History has an address. <em className="font-normal text-gold-bright">Find it.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-parchment/80">
              {placed} of the archive’s {events.length} events, marked where they happened. Run the years forward and watch the century fill the map, or
              stop on a place and read everything recorded there.
            </p>
          </Enter>
        </div>
      </header>

      <section aria-label="The modern world on the map" className="container-page">
        <Suspense fallback={<p className="py-24 text-muted">Unrolling the map…</p>}>
          <WorldAtlas
            points={points}
            unplaced={atlasUnplaced()}
            views={MAP_VIEWS}
            categories={categoryOrder.map((c) => ({ slug: c, label: categoryMeta[c].plural }))}
            map={{ land: MAP.land, rivers: MAP.rivers }}
            minYear={site.firstYear}
            maxYear={site.lastYear}
          />
        </Suspense>
      </section>

      <section aria-labelledby="states-h" id="africa-before-1900" className="mt-24 border-y border-line bg-ink-950/60 py-20 md:mt-32 md:py-24">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Africa before 1900</p>
            <h2 id="states-h" className="display mt-3 max-w-3xl text-balance text-4xl text-parchment md:text-5xl">
              Which kingdoms shared the world?
            </h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">
              Mali’s gold, Great Zimbabwe’s walls and the Swahili ports were contemporaries. Move the year to see which of the {states.length} histories in
              the Africa gallery were under way together, and where.
            </p>
          </Reveal>
          <div className="mt-12">
            <AfricaAtlas states={states} box={AFRICA_BOX} map={{ land: MAP.land, rivers: MAP.rivers }} rivers={mapMeta.rivers} />
          </div>
          <Link href="/africa" className="btn btn-ghost mt-10">
            Enter the Africa gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="method-h" className="container-page mt-20 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <h2 id="method-h" className="eyebrow">
          How this map is made
        </h2>
        <div className="prose-museum">
          <p>
            Every mark is a point: a town, a site or an installation named in the entry it belongs to. An event that concerned a whole country is marked
            at the capital, and says so. Events with no single place, such as the world wars, are listed beside the map instead of being forced onto it.
          </p>
          <p>
            The Atlas draws no historical borders. Reliable boundaries do not exist for most of the states shown here, and a confident line would claim
            more than the sources do. The coastlines and rivers are today’s, from Natural Earth, a public-domain map dataset, drawn in the Equal Earth
            projection so that Africa appears at its true size relative to the other continents.
          </p>
        </div>
      </section>
    </>
  );
}
