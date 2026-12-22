import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { journeys } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journeys: Connected History",
  description: "Curated pathways through the archive: follow Nigeria, African independence, the internet, space, medicine, artificial intelligence and the Cold War from one turning point to the next.",
  alternates: { canonical: "/journeys" },
};

export default function JourneysPage() {
  return (
    <>
      <PageHero
        eyebrow="Connected history"
        title="Journeys"
        lede="History is not a shelf of separate articles. Each journey follows one story from stop to stop, and says at every step why the next thing followed."
        trail={[{ label: "Journeys", href: "/journeys" }]}
      />
      <div className="container-page">
        <ol className="border-t border-line-strong" data-testid="journey-list">
          {journeys.map((j, i) => (
            <Reveal as="li" key={j.slug} className="border-b border-line">
              <Link href={`/journeys/${j.slug}`} className="group grid gap-x-10 gap-y-4 py-10 lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,26rem)]">
                <span className="font-serif text-3xl text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="display block text-4xl text-parchment group-hover:text-gold-bright md:text-5xl">{j.title}</span>
                  <span className="mt-3 block max-w-[60ch] leading-relaxed text-muted">{j.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold">
                    {j.stops.length} stops <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </span>
                {/* The route in miniature */}
                <span className="hidden self-center lg:block" aria-hidden="true">
                  <span className="flex items-center">
                    {j.stops.map((s, k) => (
                      <span key={k} className="flex flex-1 items-center last:flex-none">
                        <span className="h-2 w-2 shrink-0 rotate-45 border border-gold bg-ink-900 group-hover:bg-gold" />
                        {k < j.stops.length - 1 && <span className="h-px flex-1 bg-line-strong" />}
                      </span>
                    ))}
                  </span>
                  <span className="mt-3 flex justify-between text-xs text-dim">
                    <span>{j.stops[0]?.when}</span>
                    <span>{j.stops[j.stops.length - 1]?.when}</span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}
