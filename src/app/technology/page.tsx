import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImageCredit } from "@/components/archive-figure";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { getImage, techCategories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Technology Evolution: An Interactive Museum",
  description:
    "Walk through the evolution of computers, mobile phones, the internet, artificial intelligence, gaming, transportation and communication, and compare generations side by side.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology evolution"
        title="The museum of machines"
        lede="Seven galleries, each tracing one technology from its first working form to the present. Open a gallery to walk it in order, then set any two generations side by side."
        trail={[{ label: "Technology", href: "/technology" }]}
      />
      <div className="container-page">
        <ol className="border-t border-line-strong">
          {techCategories.map((c, i) => {
            const first = c.items[0];
            const last = c.items[c.items.length - 1];
            const image = c.items.map((item) => getImage(`tech:${item.id}`)).find(Boolean);
            return (
              <Reveal as="li" key={c.slug} className="grid items-center gap-x-16 gap-y-8 border-b border-line py-12 md:grid-cols-2 md:py-16">
                {image && (
                  <div className={i % 2 ? "md:order-2" : undefined}>
                    <Link href={`/technology/${c.slug}`} tabIndex={-1} aria-hidden="true" className="group relative block aspect-[3/2] overflow-hidden bg-ink-800">
                      <Image src={image.src} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="photo photo-zoom object-cover" />
                    </Link>
                    <p className="mt-3 text-xs leading-relaxed text-dim">
                      <span className="text-muted">{image.caption} </span>
                      <ImageCredit image={image} />
                    </p>
                  </div>
                )}
                <div className={image ? undefined : "md:col-span-2"}>
                  <p className="flex items-baseline gap-5">
                    <span className="font-serif text-xl text-gold-deep">Gallery {String(i + 1).padStart(2, "0")}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-dim">
                      {first.year} → {last.year}
                    </span>
                  </p>
                  <h2 className="display mt-4 text-5xl md:text-7xl">
                    <Link href={`/technology/${c.slug}`} className="text-parchment transition-colors hover:text-gold-bright">
                      {c.name}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-parchment/75">{c.tagline}</p>
                  <p className="mt-6 max-w-md border-l border-gold/40 pl-4 text-sm leading-relaxed text-muted">
                    From the {first.name} of {first.year} to the {last.name} of {last.year}.
                  </p>
                  <Link href={`/technology/${c.slug}`} className="group mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold hover:text-gold-bright">
                    Walk {c.items.length} generations
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </>
  );
}
