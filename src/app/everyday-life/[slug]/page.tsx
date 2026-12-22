import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/event-card";
import { JourneyThread } from "@/components/journey-thread";
import { JsonLd } from "@/components/json-ld";
import { LabelledSections } from "@/components/labelled-sections";
import { PageHero } from "@/components/page-hero";
import { References } from "@/components/references";
import { availableYears, eventsBySlugs, getImage, getLifeFeature, lifeFeatures } from "@/lib/content";
import { LIFE_THEME_LABEL } from "@/lib/life-themes";
import { absoluteUrl, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return lifeFeatures.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/everyday-life/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const f = getLifeFeature(slug);
  if (!f) return {};
  return {
    title: f.question,
    description: f.summary,
    alternates: { canonical: `/everyday-life/${slug}` },
    openGraph: { type: "article", title: f.question, description: f.summary, url: `/everyday-life/${slug}` },
  };
}

export default async function LifeFeaturePage({ params }: PageProps<"/everyday-life/[slug]">) {
  const { slug } = await params;
  const f = getLifeFeature(slug);
  if (!f) notFound();
  const related = eventsBySlugs(f.relatedEvents);
  const others = lifeFeatures.filter((x) => x.slug !== slug && x.themes.some((t) => f.themes.includes(t))).slice(0, 4);
  const hasYear = availableYears.includes(f.year);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: f.question,
          description: f.summary,
          url: absoluteUrl(`/everyday-life/${slug}`),
          inLanguage: "en-GB",
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          citation: f.references.map((r) => r.url),
        }}
      />
      <PageHero
        eyebrow={`Everyday life · ${f.place} · ${f.period}`}
        title={f.question}
        lede={f.summary}
        image={getImage(`life:${slug}`)}
        trail={[
          { label: "Everyday life", href: "/everyday-life" },
          { label: f.title, href: `/everyday-life/${slug}` },
        ]}
      >
        <ul className="mt-6 flex flex-wrap gap-2">
          {f.themes.map((t) => (
            <li key={t} className="border border-line px-3 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-parchment/75">
              {LIFE_THEME_LABEL[t]}
            </li>
          ))}
        </ul>
      </PageHero>
      <div className="container-page">
        <p className="mb-14 max-w-[70ch] border-l border-gold pl-5 text-sm leading-relaxed text-muted">
          Sections marked <strong className="font-medium text-parchment">Established fact</strong> rest on documented records. Sections marked{" "}
          <strong className="font-medium text-parchment">Interpretation</strong> are a general picture: true of many people, never of everyone.
        </p>
        <div className="max-w-4xl">
          <LabelledSections sections={f.sections} />
        </div>
        {hasYear && (
          <p className="mt-16">
            <Link href={`/time-machine/${f.year}`} className="btn btn-primary">
              See the world in {f.year} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        )}
      </div>

      {related.length > 0 && (
        <section className="container-page mt-24" aria-labelledby="rel-h">
          <p className="eyebrow">Behind the daily routine</p>
          <h2 id="rel-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
            The events that shaped it
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((e) => (
              <EventCard key={e.slug} event={e} variant="compact" />
            ))}
          </div>
        </section>
      )}

      <JourneyThread kind="life" id={slug} />

      <div className="container-page mt-24">
        <References references={f.references} title="Sources for this feature" />
        {others.length > 0 && (
          <nav aria-label="More everyday life" className="mt-16 border-t border-line-strong pt-10">
            <p className="eyebrow">Keep asking</p>
            <ul className="mt-5 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/everyday-life/${o.slug}`} className="group block">
                    <span className="text-xs text-dim">{o.period}</span>
                    <span className="block font-serif text-2xl leading-snug text-parchment group-hover:text-gold-bright">{o.question}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </article>
  );
}
