import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArchiveFigure } from "@/components/archive-figure";
import { DecadeTile } from "@/components/decade-tile";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { References } from "@/components/references";
import { eras, getDecade, getEra, getImage, regionLabel } from "@/lib/content";
import { eraAccent } from "@/lib/decade-themes";
import { absoluteUrl, site } from "@/lib/site";

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return eras.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/eras/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const era = getEra(slug);
  if (!era) return {};
  const title = `${era.name} (${era.range})`;
  return {
    title,
    description: era.tagline,
    alternates: { canonical: `/eras/${slug}` },
    openGraph: { type: "article", title, description: era.tagline, url: `/eras/${slug}` },
  };
}

export default async function EraPage({ params }: PageProps<"/eras/[slug]">) {
  const { slug } = await params;
  const era = getEra(slug);
  if (!era) notFound();

  const index = eras.findIndex((e) => e.slug === slug);
  const previous = eras[index - 1];
  const next = eras[index + 1];
  const hero = getImage(`era:${slug}`);
  const africaImage = getImage(`era:${slug}:africa`);
  const eraDecades = era.decades.map(getDecade).filter((d) => d !== undefined);

  return (
    <article style={{ "--accent": eraAccent(slug) } as CSSProperties}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: era.name,
          description: era.tagline,
          url: absoluteUrl(`/eras/${slug}`),
          inLanguage: "en-GB",
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <PageHero
        tall
        image={hero}
        eyebrow={`Era ${String(index + 1).padStart(2, "0")} · ${era.range}`}
        title={era.name}
        lede={era.tagline}
        trail={[
          { label: "Eras", href: "/eras" },
          { label: era.name, href: `/eras/${slug}` },
        ]}
      />

      <div className="container-page mt-10">
        <Reveal className="space-y-6">
          {era.overview.map((p, i) => (
            <p
              key={p}
              className={
                i === 0
                  ? "max-w-4xl text-balance font-serif text-3xl leading-snug text-parchment md:text-4xl"
                  : "max-w-[66ch] text-lg leading-relaxed text-parchment/80"
              }
            >
              {p}
            </p>
          ))}
        </Reveal>
      </div>

      <section aria-labelledby="highlights" className="container-page mt-24">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">Turning points</p>
        <h2 id="highlights" className="display mt-3 text-4xl text-parchment md:text-5xl">
          Around the world
        </h2>
        <ol className="mt-10 border-l border-accent/40">
          {era.highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={Math.min(i, 4) * 0.03}>
              <div className="relative grid gap-x-10 gap-y-2 pb-10 pl-7 md:grid-cols-[11rem_minmax(0,1fr)] md:pl-10">
                <span className="absolute -left-[5px] top-2.5 h-[9px] w-[9px] rotate-45 bg-accent" aria-hidden="true" />
                <div>
                  <p className="font-serif text-2xl text-accent">{h.when}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-dim">{regionLabel[h.region]}</p>
                </div>
                <div>
                  <h3 className="font-serif text-3xl leading-tight text-parchment">{h.title}</h3>
                  <p className="mt-2 max-w-[64ch] leading-relaxed text-parchment/80">{h.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="africa-feature" className="mt-12 border-y border-line bg-ink-950/60 py-16 md:py-24">
        <div className={`container-page grid gap-12 ${africaImage ? "lg:grid-cols-2 lg:gap-20" : ""}`}>
          <Reveal>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">Africa in this era</p>
            <h2 id="africa-feature" className="display mt-3 text-balance text-4xl text-parchment md:text-5xl">
              {era.africa.title}
            </h2>
            <div className="prose-museum mt-8">
              {era.africa.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          {africaImage && (
            <Reveal delay={0.08}>
              <ArchiveFigure image={africaImage} />
            </Reveal>
          )}
        </div>
      </section>

      {eraDecades.length > 0 && (
        <section aria-labelledby="era-decades" className="container-page mt-20">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">Go deeper</p>
          <h2 id="era-decades" className="display mt-3 text-4xl text-parchment md:text-5xl">
            Decade by decade
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eraDecades.map((d) => (
              <li key={d.slug}>
                <DecadeTile decade={d} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="container-page mt-20">
        <References references={era.references} title="Sources for this era" />
      </div>

      <nav aria-label="Other eras" className="container-page mt-16 grid gap-px border border-line bg-line sm:grid-cols-2">
        {previous ? (
          <Link href={`/eras/${previous.slug}`} className="group bg-ink-900 p-8 hover:bg-ink-850">
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-dim">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Earlier · {previous.range}
            </span>
            <span className="mt-3 block font-serif text-3xl text-parchment group-hover:text-gold-bright">{previous.name}</span>
          </Link>
        ) : (
          <span className="bg-ink-900" />
        )}
        {next ? (
          <Link href={`/eras/${next.slug}`} className="group bg-ink-900 p-8 text-right hover:bg-ink-850">
            <span className="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.18em] text-dim">
              Later · {next.range} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-3 block font-serif text-3xl text-parchment group-hover:text-gold-bright">{next.name}</span>
          </Link>
        ) : (
          <span className="bg-ink-900" />
        )}
      </nav>
    </article>
  );
}
