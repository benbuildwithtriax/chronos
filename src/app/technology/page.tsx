import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
        <ol className="grid gap-px border border-line bg-line md:grid-cols-2">
          {techCategories.map((c, i) => {
            const first = c.items[0];
            const last = c.items[c.items.length - 1];
            const image = c.items.map((item) => getImage(`tech:${item.id}`)).find(Boolean);
            return (
              <Reveal
                as="li"
                key={c.slug}
                delay={(i % 2) * 0.06}
                className={`bg-ink-900 ${i === techCategories.length - 1 && techCategories.length % 2 === 1 ? "md:col-span-2" : ""}`}
              >
                <Link href={`/technology/${c.slug}`} className="group relative isolate flex h-full min-h-[20rem] flex-col justify-between overflow-hidden p-7 md:p-10">
                  {image && (
                    <>
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="photo photo-zoom -z-20 object-cover opacity-30 transition-opacity duration-700 group-hover:opacity-45"
                      />
                      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
                    </>
                  )}
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-xl text-gold-deep">Gallery {String(i + 1).padStart(2, "0")}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-dim">
                      {first.year} → {last.year}
                    </span>
                  </div>
                  <div className="mt-16">
                    <h2 className="display text-5xl text-parchment transition-colors group-hover:text-gold-bright">{c.name}</h2>
                    <p className="mt-3 max-w-md leading-relaxed text-muted">{c.tagline}</p>
                    <p className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold">
                      {c.items.length} generations
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </>
  );
}
