import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveFigure } from "@/components/archive-figure";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { References, uniqueReferences } from "@/components/references";
import { TechCompare } from "@/components/tech-compare";
import { events, getImage, getTechCategory, techCategories } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return techCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/technology/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = getTechCategory(category);
  if (!cat) return {};
  const title = `The Evolution of ${cat.name}`;
  const description = `${cat.tagline} ${cat.items.length} generations from ${cat.items[0].year} to ${cat.items[cat.items.length - 1].year}, with specifications to compare.`;
  return {
    title,
    description,
    alternates: { canonical: `/technology/${category}` },
    openGraph: { type: "article", title, description, url: `/technology/${category}` },
  };
}

export default async function TechCategoryPage({ params }: PageProps<"/technology/[category]">) {
  const { category } = await params;
  const cat = getTechCategory(category);
  if (!cat) notFound();

  const index = techCategories.findIndex((c) => c.slug === cat.slug);
  const previous = techCategories[index - 1];
  const next = techCategories[index + 1];
  const relatedEvents = events.filter((e) => e.techCategory === cat.slug);
  const heroImage = cat.items.map((item) => getImage(`tech:${item.id}`)).find(Boolean);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `The Evolution of ${cat.name}`,
          description: cat.tagline,
          url: absoluteUrl(`/technology/${cat.slug}`),
          inLanguage: "en-GB",
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <PageHero
        eyebrow={`Technology museum · Gallery ${String(index + 1).padStart(2, "0")}`}
        title={cat.name}
        lede={cat.tagline}
        image={heroImage}
        trail={[
          { label: "Technology", href: "/technology" },
          { label: cat.name, href: `/technology/${cat.slug}` },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#gallery" className="btn btn-primary">
            Walk the gallery
          </a>
          <a href="#compare" className="btn btn-ghost">
            Compare generations
          </a>
        </div>
      </PageHero>

      <div className="container-page mt-14">
        <div className="prose-museum">
          {cat.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <nav aria-label={`${cat.name} by year`} className="no-scrollbar mt-12 overflow-x-auto">
          <ol className="flex w-max min-w-full">
            {cat.items.map((item) => (
              <li key={item.id} className="relative min-w-36 flex-1 border-t border-line-strong pr-6 pt-5">
                <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rotate-45 bg-gold" aria-hidden="true" />
                <a href={`#${item.id}`} className="group block">
                  <span className="font-serif text-2xl text-gold">{item.year}</span>
                  <span className="mt-1 block text-sm leading-snug text-parchment/85 group-hover:text-gold-bright">
                    {item.name}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <section id="gallery" aria-label="Gallery" className="container-page mt-20 scroll-mt-28 space-y-24">
        {cat.items.map((item, i) => {
          const image = getImage(`tech:${item.id}`);
          return (
            <Reveal as="article" key={item.id}>
              <div id={item.id} className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                  {image ? (
                    <ArchiveFigure image={image} aspect="aspect-[4/3]" />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center border border-line bg-ink-850" aria-hidden="true">
                      <span className="display text-[7rem] text-gold/20 md:text-[10rem]">{item.year}</span>
                    </div>
                  )}
                </div>
                <div>
                  <p className="flex items-baseline gap-4">
                    <span className="display text-6xl text-gold">{item.year}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-dim">
                      Exhibit {String(i + 1).padStart(2, "0")} of {String(cat.items.length).padStart(2, "0")}
                    </span>
                  </p>
                  <h2 className="display mt-3 text-4xl text-parchment md:text-5xl">{item.name}</h2>
                  <p className="mt-2 text-sm text-muted">
                    {item.maker} · {item.origin}
                  </p>
                  <p className="mt-6 font-serif text-2xl leading-snug text-parchment/95">{item.summary}</p>
                  <p className="mt-4 max-w-[62ch] leading-relaxed text-parchment/75">{item.context}</p>
                  <p className="mt-4 max-w-[62ch] border-l border-gold/60 pl-4 leading-relaxed text-parchment/85">
                    {item.significance}
                  </p>
                  <dl className="mt-8 grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2">
                    {cat.specFields.map((field) => (
                      <div key={field} className="border-b border-line py-3">
                        <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-dim">{field}</dt>
                        <dd className="mt-1 text-sm text-parchment/90">{item.specs[field] ?? "—"}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-xs leading-relaxed text-dim">
                    Sources:{" "}
                    {item.references.map((r, j) => (
                      <span key={r.url}>
                        {j > 0 && "; "}
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold-bright">
                          {r.publisher}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section id="compare" aria-labelledby="compare-h" className="mt-28 scroll-mt-24 border-y border-line bg-ink-950/60 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            id="compare-h"
            eyebrow="Compare generations"
            title="Side by side"
            lede="Choose any two exhibits from this gallery to see how far the technology travelled between them."
          />
          <div className="mt-12">
            <TechCompare
              specFields={cat.specFields}
              items={cat.items.map((i) => ({
                id: i.id,
                name: i.name,
                year: i.year,
                maker: i.maker,
                summary: i.summary,
                specs: i.specs,
              }))}
            />
          </div>
        </div>
      </section>

      {relatedEvents.length > 0 && (
        <section aria-labelledby="tech-events" className="container-page mt-20">
          <h2 id="tech-events" className="eyebrow">
            On the timeline
          </h2>
          <ul className="mt-5 grid gap-x-10 md:grid-cols-2">
            {relatedEvents.map((e) => (
              <li key={e.slug}>
                <Link href={`/events/${e.slug}`} className="group flex items-baseline gap-5 border-b border-line py-4">
                  <span className="w-14 shrink-0 font-serif text-xl text-gold">{e.date.slice(0, 4)}</span>
                  <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">{e.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="container-page mt-20">
        <References references={uniqueReferences(cat.items.flatMap((i) => i.references))} title="Sources for this gallery" />
      </div>

      <nav aria-label="Other galleries" className="container-page mt-16 grid gap-px border border-line bg-line sm:grid-cols-2">
        {previous ? (
          <Link href={`/technology/${previous.slug}`} className="group bg-ink-900 p-8 hover:bg-ink-850">
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-dim">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous gallery
            </span>
            <span className="mt-3 block font-serif text-3xl text-parchment group-hover:text-gold-bright">{previous.name}</span>
          </Link>
        ) : (
          <span className="bg-ink-900" />
        )}
        {next ? (
          <Link href={`/technology/${next.slug}`} className="group bg-ink-900 p-8 text-right hover:bg-ink-850">
            <span className="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.18em] text-dim">
              Next gallery <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
