import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Backdrop } from "@/components/archive-figure";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { eras, getImage } from "@/lib/content";
import { eraAccent } from "@/lib/decade-themes";

export const metadata: Metadata = {
  title: "Eras of World History: From the First Cities to Today",
  description:
    "Seven eras of human history, from the ancient world to the present, told as world history with Africa, Asia and the Americas at the centre of the story.",
  alternates: { canonical: "/eras" },
};

export default function ErasPage() {
  return (
    <>
      <PageHero
        eyebrow="Historical periods"
        title="Five thousand years, seven doors"
        lede="The long view. Each era gathers its turning points from every inhabited continent, with a closer look at what was happening in Africa."
        trail={[{ label: "Eras", href: "/eras" }]}
      />
      <div className="container-page">
        <ol className="space-y-5">
          {eras.map((era, i) => (
            <Reveal as="li" key={era.slug}>
              <Link
                href={`/eras/${era.slug}`}
                style={{ "--accent": eraAccent(era.slug) } as CSSProperties}
                className="group relative isolate grid min-h-[17rem] items-end gap-6 overflow-hidden border border-line bg-ink-850 p-7 transition-colors hover:border-accent md:grid-cols-[minmax(0,1fr)_auto] md:p-12"
              >
                <Backdrop image={getImage(`era:${era.slug}`)} tone="card" />
                <div className="relative">
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
                    {String(i + 1).padStart(2, "0")} · {era.range}
                  </p>
                  <h2 className="display mt-3 text-5xl text-parchment group-hover:text-accent md:text-6xl">{era.name}</h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-parchment/80">{era.tagline}</p>
                </div>
                <p className="relative flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
                  Enter <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </p>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}
