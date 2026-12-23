import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ImageCredit } from "@/components/archive-figure";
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
      {/* Seven doors in a row down the page: the span of years is the anchor, the photograph stands beside it. */}
      <ol className="container-page border-b border-line-strong">
        {eras.map((era, i) => {
          const image = getImage(`era:${era.slug}`);
          return (
            <li key={era.slug} style={{ "--accent": eraAccent(era.slug) } as CSSProperties} className="border-t border-line-strong py-12 md:py-16">
              <Reveal className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-end">
                <div>
                  <p className="flex items-baseline gap-4">
                    <span className="display text-3xl tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-xs uppercase tracking-[0.22em] text-muted">{era.range}</span>
                  </p>
                  <h2 className="mt-4">
                    <Link href={`/eras/${era.slug}`} className="display text-balance text-5xl text-parchment transition-colors hover:text-accent md:text-7xl">
                      {era.name}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-[52ch] font-serif text-2xl leading-snug text-parchment/85">{era.tagline}</p>
                  <p className="mt-7 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-xs uppercase tracking-[0.18em]">
                    <Link href={`/eras/${era.slug}`} className="group inline-flex items-center gap-2 text-accent" aria-label={`Enter ${era.name}`}>
                      Enter the era <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <span className="text-dim">
                      {era.highlights.length} turning points{era.decades.length > 0 ? ` · ${era.decades.length} decades` : ""}
                    </span>
                  </p>
                </div>
                {image ? (
                  <div>
                    <Link href={`/eras/${era.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[3/2] overflow-hidden bg-ink-800">
                      <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 448px, 100vw" className="photo photo-zoom object-cover" priority={i === 0} />
                    </Link>
                    <p className="mt-3 text-[0.65rem] leading-relaxed text-dim">
                      <span className="text-muted">{image.caption} </span>
                      <ImageCredit image={image} />
                    </p>
                  </div>
                ) : (
                  /* No photograph is held for this era: its first turning points stand in the margin instead. */
                  <ol className="border-t border-line" aria-label={`Turning points of ${era.name}`}>
                    {era.highlights.slice(0, 4).map((h) => (
                      <li key={h.title} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-baseline gap-x-5 border-b border-line py-3">
                        <span className="text-xs tabular-nums text-accent">{h.when}</span>
                        <span className="font-serif text-xl leading-snug text-parchment/90">{h.title}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </>
  );
}
