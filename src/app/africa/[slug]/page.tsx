import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveFigure } from "@/components/archive-figure";
import { EventCard } from "@/components/event-card";
import { JourneyThread } from "@/components/journey-thread";
import { JsonLd } from "@/components/json-ld";
import { LabelledSections } from "@/components/labelled-sections";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { References } from "@/components/references";
import { civilizations, eventsBySlugs, getCivilization, getImage, getImages } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return civilizations.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/africa/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCivilization(slug);
  if (!c) return {};
  const title = `${c.name} (${c.period})`;
  return {
    title,
    description: c.summary,
    alternates: { canonical: `/africa/${slug}` },
    openGraph: { type: "article", title, description: c.summary, url: `/africa/${slug}` },
  };
}

export default async function CivilizationPage({ params }: PageProps<"/africa/[slug]">) {
  const { slug } = await params;
  const c = getCivilization(slug);
  if (!c) notFound();
  const index = civilizations.findIndex((x) => x.slug === slug);
  const previous = civilizations[index - 1];
  const next = civilizations[index + 1];
  const related = eventsBySlugs(c.relatedEvents);
  const figures = getImages(`civilization:${slug}`);
  const figureRows = Array.from({ length: Math.ceil(figures.length / 2) }, (_, i) => figures.slice(i * 2, i * 2 + 2));

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: c.name,
          description: c.summary,
          url: absoluteUrl(`/africa/${slug}`),
          inLanguage: "en-GB",
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          citation: c.references.map((r) => r.url),
        }}
      />
      <PageHero
        eyebrow={`${c.region} · ${c.period}`}
        title={c.name}
        lede={c.summary}
        image={getImage(`civilization:${slug}`)}
        trail={[
          { label: "Africa through time", href: "/africa" },
          { label: c.name, href: `/africa/${slug}` },
        ]}
      />
      <div className="container-page grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <LabelledSections sections={c.sections} />
          {figures.length > 0 && (
            <section className="mt-16" aria-labelledby="record-h" data-testid="civilization-figures">
              <h2 id="record-h" className="display text-3xl text-parchment md:text-4xl">
                What can be seen today
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                Each caption says what the image is: a map, an excavated object, a place as it stands now, or a record
                made later.
              </p>
              {/* Pairs share a row at equal height: each figure's width follows its own proportions. */}
              <div className="mt-8 space-y-10">
                {figureRows.map((row) => (
                  <div key={row[0].key} className="flex flex-col gap-x-8 gap-y-10 sm:flex-row">
                    {row.map(({ key, image }) => (
                      <div key={key} className="min-w-0" style={{ flex: `${image.width / image.height} 1 0%` }}>
                          <Reveal>
                            <ArchiveFigure image={image} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 100vw" />
                          </Reveal>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}
          <section className="mt-16" aria-labelledby="legacy-h">
            <h2 id="legacy-h" className="display text-3xl text-parchment md:text-4xl">
              What endured
            </h2>
            <ul className="mt-6 space-y-4">
              {c.legacy.map((l, i) => (
                <li key={i} className="border-l border-gold pl-5 leading-relaxed text-parchment/85">
                  {l}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Key facts">
          <dl className="border-t border-line-strong">
            {c.keyFacts.map((f) => (
              <div key={f.label} className="border-b border-line py-4">
                <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-dim">{f.label}</dt>
                <dd className="mt-1 font-serif text-xl leading-snug text-parchment">{f.value}</dd>
              </div>
            ))}
            <div className="border-b border-line py-4">
              <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-dim">Present-day countries</dt>
              <dd className="mt-1 text-sm leading-relaxed text-parchment/85">{c.modernCountries.join(", ")}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-page mt-24" aria-labelledby="rel-h">
          <p className="eyebrow">Into the modern archive</p>
          <h2 id="rel-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
            Where this history resurfaces
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((e) => (
              <EventCard key={e.slug} event={e} variant="compact" />
            ))}
          </div>
        </section>
      )}

      <JourneyThread kind="civilization" id={slug} />

      <div className="container-page mt-24">
        <References references={c.references} title="Sources for this history" />
        <nav aria-label="More African histories" className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2">
          {previous ? (
            <Link href={`/africa/${previous.slug}`} className="group bg-ink-900 p-6 hover:bg-ink-850">
              <span className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-dim">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Earlier · {previous.period}
              </span>
              <span className="mt-2 block font-serif text-2xl text-parchment group-hover:text-gold-bright">{previous.name}</span>
            </Link>
          ) : (
            <span className="bg-ink-900" />
          )}
          {next ? (
            <Link href={`/africa/${next.slug}`} className="group bg-ink-900 p-6 hover:bg-ink-850 sm:text-right">
              <span className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-dim sm:justify-end">
                Later · {next.period} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 block font-serif text-2xl text-parchment group-hover:text-gold-bright">{next.name}</span>
            </Link>
          ) : (
            <span className="bg-ink-900" />
          )}
        </nav>
      </div>
    </article>
  );
}
