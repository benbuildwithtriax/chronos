import type { Metadata } from "next";
import Link from "next/link";
import { CertaintyBadge, certaintyMeta } from "@/components/certainty";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { allImages, calendar, decades, events, people, techCategories, whatIfScenarios } from "@/lib/content";
import { atlasUnplaced } from "@/lib/atlas";
import { buildGraph } from "@/lib/connections";
import { eventPlaces } from "@/content/places";
import type { Certainty } from "@/lib/types";

export const metadata: Metadata = {
  title: "About CHRONOS and How We Handle History",
  description:
    "How CHRONOS sources, labels and checks its history: reference standards, the difference between fact, interpretation, dispute and speculation, how the maps and connections are made, image licensing and privacy.",
  alternates: { canonical: "/about" },
};

const labels: Certainty[] = ["established", "interpretation", "disputed", "hypothetical"];

export default function AboutPage() {
  const references = new Set(events.flatMap((e) => e.references.map((r) => r.url))).size;
  const graph = buildGraph();
  const placed = Object.keys(eventPlaces).length;
  const unplaced = atlasUnplaced().length;
  const facts = [
    { n: events.length, label: "events with full accounts" },
    { n: decades.length, label: "decades, 1900s to 2020s" },
    { n: people.length, label: "people profiled" },
    { n: techCategories.reduce((n, c) => n + c.items.length, 0), label: "technology exhibits" },
    { n: [...calendar.values()].reduce((n, l) => n + l.length, 0), label: "dated calendar entries" },
    { n: references, label: "sources cited for events" },
  ];

  return (
    <>
      <PageHero
        eyebrow="About & method"
        title="A museum you can walk through from anywhere"
        lede="CHRONOS is a free educational resource for exploring world history by decade, by event, by place, by technology and by date. It treats African and Nigerian history as part of the main story, because it is."
        trail={[{ label: "About & Method", href: "/about" }]}
      />

      <div className="container-page space-y-24">
        <section aria-labelledby="numbers">
          <h2 id="numbers" className="sr-only">
            The collection in numbers
          </h2>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-9 border-y border-line-strong py-10 md:grid-cols-3 lg:grid-cols-6">
            {facts.map((f) => (
              <div key={f.label}>
                <dd className="display text-6xl text-gold md:text-7xl">{f.n}</dd>
                <dt className="mt-2 max-w-[14ch] text-xs leading-relaxed text-muted">{f.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        <Reveal as="section" className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 className="eyebrow">Our standards</h2>
          <div className="prose-museum">
            <p className="!text-xl !text-parchment">
              History earns trust by showing its working. Every event, person, decade, era and technology exhibit on this
              site lists the sources it rests on, and the sources are institutions a reader can check: museums, national
              archives, universities, United Nations bodies, scientific organisations and edited reference works.
            </p>
            <p>
              We do not invent events, dates, quotations, statistics or people. Where a date is known only to the month or
              the year, that is the precision we give. Where a figure such as a death toll is contested, we say so and give
              the range. Direct quotations appear only where the wording is short, famous and securely documented.
            </p>
            <p>
              The collection is curated, not complete. It begins with the twentieth and twenty-first centuries and will
              grow. An absence here means only that something has not yet been catalogued. If you find an error, it is
              ours, and we want to correct it.
            </p>
          </div>
        </Reveal>

        <section aria-labelledby="labels">
          <p className="eyebrow">Reading the labels</p>
          <h2 id="labels" className="display mt-3 text-4xl text-parchment md:text-5xl">
            Four kinds of statement
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Not everything said about the past has the same standing. These labels appear throughout the site so you always
            know which kind of statement you are reading.
          </p>
          <ul className="mt-10 border-b border-line">
            {labels.map((kind) => (
              <li
                key={kind}
                className={`grid gap-x-14 gap-y-4 border-t py-9 md:grid-cols-[14rem_minmax(0,1fr)] ${
                  kind === "hypothetical" ? "border-dashed border-fuchsia-300/40" : "border-line"
                }`}
              >
                <div>
                  <CertaintyBadge kind={kind} />
                </div>
                <div>
                  <p className="max-w-3xl text-balance font-serif text-3xl leading-snug text-parchment md:text-4xl">{certaintyMeta[kind].description}</p>
                  <p className="mt-4 max-w-[66ch] leading-relaxed text-muted">
                    {kind === "established" &&
                      "Used for the background and “what happened” sections of every event, and for the documented half of each What If? scenario."}
                    {kind === "interpretation" && "Used for “why it mattered”. Significance is an argument, and we present it as one."}
                    {kind === "disputed" &&
                      "Used in “where accounts differ” panels: casualty figures, questions of credit and responsibility, contested motives."}
                    {kind === "hypothetical" && (
                      <>
                        Used only in{" "}
                        <Link href="/what-if" className="link-gold">
                          What If?
                        </Link>
                        , always with a dashed rule, and never mixed into historical articles.
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Reveal as="section" className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 className="eyebrow">Photographs</h2>
          <div className="prose-museum">
            <p>
              Photography is evidence, so we treat it that way. Every image on CHRONOS is a real photograph or a photograph
              of a real object, held in the public domain or released under a free licence, and drawn from Wikimedia
              Commons, where each file records its origin. Many come from the collections of NASA, national archives,
              libraries and museums.
            </p>
            <p>
              No image on this site is AI-generated, and none is presented as something it is not. Where no suitably
              licensed photograph exists, the page goes without one. Each image carries its creator and licence beside it,
              and the full list of {allImages().length} is on the{" "}
              <Link href="/credits" className="link-gold">
                image credits
              </Link>{" "}
              page.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 className="eyebrow">Maps</h2>
          <div className="prose-museum">
            <p>
              The{" "}
              <Link href="/atlas" className="link-gold">
                Atlas
              </Link>{" "}
              marks {placed} events at the town, site or installation where they happened, and the capitals and
              principal towns of the African states in the gallery. The outlines of land and rivers come from Natural
              Earth, which is public-domain data. Each position has been checked against published coordinates for the
              place and is given to about a kilometre, far finer than a map of this size can show.
            </p>
            <p>
              A point on a map is a simplification, and we say where it is one. When an event belongs to a country or
              to several cities, the marker sits at the capital or the first place named, and the entry says what the
              marker stands for. {unplaced} events too large for any single mark, the world wars among them, are listed
              beside the map and not on it. We draw no historical borders: for most of the states in the Africa gallery
              no reliable boundary survives, and a line would claim more than the sources do.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 className="eyebrow">Connections</h2>
          <div className="prose-museum">
            <p>
              The{" "}
              <Link href="/connections" className="link-gold">
                connections engine
              </Link>{" "}
              joins {graph.nodes.length} entries with {graph.edges.length} links. Every link was made by an editor
              somewhere in the archive: an event listed as related to another, a person named in an event, a step in a
              journey, an entry in the Africa or everyday-life galleries. None is inferred by software, and each one
              shows the reason it exists.
            </p>
            <p>
              A connection means that two entries belong to the same story. It does not by itself mean that one caused
              the other. Where the archive argues for cause, it does so in the entry, under the interpretation label.
              The same care applies to the lifetime pages: a person being alive when something happened is not the same
              as taking part in it.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 className="eyebrow">Perspective</h2>
          <div className="prose-museum">
            <p>
              Much popular history online treats Europe and North America as the default and the rest of the world as a
              supplement. CHRONOS does not. Each decade has its own galleries for Africa and for Nigeria alongside the
              world, and the timeline, the calendar and the people pages are built to the same principle.
            </p>
            <p>Colonialism, slavery, apartheid and genocide are described plainly, in the terms historians use.</p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 className="eyebrow">Your privacy</h2>
          <div className="prose-museum">
            <p>
              CHRONOS has no accounts, no advertising and no tracking cookies. The{" "}
              <Link href="/time-machine" className="link-gold">
                Personal Time Machine
              </Link>{" "}
              asks for a year and nothing else. That year appears in the page address so that you can share the page; it
              is not stored against you or sent to anyone.
            </p>
          </div>
        </Reveal>

        <section aria-labelledby="scenarios-note" className="border-t border-line-strong pt-10">
          <h2 id="scenarios-note" className="display text-4xl text-parchment md:text-5xl">
            Where to begin
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
            {[
              { href: "/decades/1960s", label: "The 1960s, the decade of independence" },
              { href: "/atlas", label: "The Atlas: where history happened" },
              { href: "/connections", label: "What led to Nigeria’s independence, and what followed" },
              { href: "/timeline?category=african-history", label: "African history on the timeline" },
              { href: "/technology/mobile-phones", label: "Compare the first mobile phone with a modern one" },
              { href: "/time-machine", label: "The world in the year you were born" },
              { href: "/on-this-day", label: "What happened on today’s date" },
              { href: `/what-if/${whatIfScenarios[0]?.slug ?? ""}`, label: whatIfScenarios[0]?.title ?? "What If?" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-gold font-serif text-xl">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
