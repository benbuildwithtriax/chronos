import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageCredit } from "@/components/archive-figure";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { getImage, getJourney, journeys } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return journeys.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journeys/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const j = getJourney(slug);
  if (!j) return {};
  return {
    title: `${j.title}: a journey in ${j.stops.length} stops`,
    description: j.summary,
    alternates: { canonical: `/journeys/${slug}` },
    openGraph: { type: "article", title: j.title, description: j.summary, url: `/journeys/${slug}` },
  };
}

export default async function JourneyPage({ params }: PageProps<"/journeys/[slug]">) {
  const { slug } = await params;
  const journey = getJourney(slug);
  if (!journey) notFound();
  const others = journeys.filter((j) => j.slug !== slug);
  const hero = (journey.heroKey && getImage(journey.heroKey)) || journey.stops.map((s) => s.imageKey && getImage(s.imageKey)).find(Boolean) || undefined;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: journey.title,
          description: journey.summary,
          url: absoluteUrl(`/journeys/${slug}`),
          itemListElement: journey.stops.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: absoluteUrl(s.href.split("#")[0]) })),
        }}
      />
      <PageHero
        eyebrow={`A journey in ${journey.stops.length} stops`}
        title={journey.title}
        lede={journey.summary}
        image={hero}
        trail={[
          { label: "Journeys", href: "/journeys" },
          { label: journey.short, href: `/journeys/${slug}` },
        ]}
      />
      <div className="container-page">
        <div className="prose-museum max-w-3xl">
          {journey.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <ol className="relative mt-16" data-testid="journey-stops">
          <span className="absolute bottom-0 left-[0.4rem] top-2 w-px bg-line-strong md:left-[8.5rem]" aria-hidden="true" />
          {journey.stops.map((stop, i) => {
            const image = stop.imageKey ? getImage(stop.imageKey) : undefined;
            return (
              <Reveal as="li" key={`${stop.step.kind}-${stop.step.ref}`} className="relative grid gap-x-10 pb-14 pl-8 md:grid-cols-[7rem_minmax(0,1fr)] md:pl-0">
                <span className="absolute left-0 top-2 h-[0.85rem] w-[0.85rem] rotate-45 border border-gold bg-ink-900 md:left-[8.1rem]" aria-hidden="true" />
                <p className="font-serif text-lg leading-tight text-gold md:pt-0.5 md:text-right">{stop.when}</p>
                <div className="md:pl-12">
                  {/* Why this stop follows the last one */}
                  <p className="max-w-[62ch] text-[0.95rem] italic leading-relaxed text-parchment/75">{stop.step.link}</p>
                  <Link href={stop.href} className="group mt-4 grid gap-6 sm:grid-cols-[minmax(0,1fr)_11rem] sm:items-start">
                    <span>
                      <span className="block text-[0.68rem] uppercase tracking-[0.2em] text-copper-bright">
                        Stop {i + 1} · {stop.kindLabel}
                      </span>
                      <span className="display mt-2 block text-3xl text-parchment group-hover:text-gold-bright md:text-4xl">{stop.title}</span>
                      <span className="mt-3 block max-w-[62ch] leading-relaxed text-muted">{stop.summary}</span>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold">
                        Read this stop <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </span>
                    {image && (
                      <span className="relative hidden aspect-[4/3] overflow-hidden border border-line sm:block">
                        <Image src={image.src} alt="" fill sizes="176px" className="photo object-cover" />
                      </span>
                    )}
                  </Link>
                  {image && (
                    <p className="mt-2 hidden text-[0.65rem] text-dim sm:block">
                      <ImageCredit image={image} />
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>

        <nav aria-label="Other journeys" className="mt-10 border-t border-line-strong pt-10">
          <p className="eyebrow">Begin another journey</p>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {others.map((j) => (
              <li key={j.slug}>
                <Link href={`/journeys/${j.slug}`} className="font-serif text-2xl text-parchment/85 hover:text-gold-bright">
                  {j.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
