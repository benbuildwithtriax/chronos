import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveFigure } from "@/components/archive-figure";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowRight } from "lucide-react";
import { EventCard } from "@/components/event-card";
import { LifeLedger } from "@/components/life-ledger";
import { JsonLd } from "@/components/json-ld";
import { Enter, Reveal } from "@/components/motion";
import { References } from "@/components/references";
import { eventsBetween, eventsForPerson, getDecade, getImage, getPerson, isLandmark, people, regionLabel } from "@/lib/content";
import { daySlug, formatDate, monthDayKey, parseDate } from "@/lib/dates";
import { site } from "@/lib/site";
import { decadeTheme } from "@/lib/decade-themes";
import { absoluteUrl } from "@/lib/site";

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/people/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) return {};
  const portrait = getImage(`person:${slug}`);
  const title = `${person.name} (${person.lifespan})`;
  return {
    title,
    description: person.summary,
    alternates: { canonical: `/people/${slug}` },
    openGraph: {
      type: "profile",
      title,
      description: person.summary,
      url: `/people/${slug}`,
      ...(portrait ? { images: [{ url: portrait.src, width: portrait.width, height: portrait.height, alt: portrait.alt }] } : {}),
    },
  };
}

export default async function PersonPage({ params }: PageProps<"/people/[slug]">) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();

  const portrait = getImage(`person:${slug}`);
  const linkedEvents = eventsForPerson(slug);
  const linkedDecades = person.decades.map(getDecade).filter((d) => d !== undefined);
  const birthKey = person.birthDate ? monthDayKey(person.birthDate) : undefined;
  // The archive's landmark events that fell within this life, with the ones the person is tied to.
  const birthYear = person.birthDate ? parseDate(person.birthDate).year : undefined;
  const lastYear = person.deathDate ? parseDate(person.deathDate).year : site.lastYear;
  const linkedSlugs = new Set(linkedEvents.map((e) => e.slug));
  const lifetime = birthYear ? eventsBetween(birthYear, lastYear).filter((e) => linkedSlugs.has(e.slug) || isLandmark(e.slug)) : [];
  const surname = person.name.split(" ").slice(-1)[0];
  const others = people.filter((p) => p.slug !== slug && p.region === person.region).slice(0, 4);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: person.name,
          description: person.summary,
          url: absoluteUrl(`/people/${slug}`),
          ...(person.birthDate ? { birthDate: person.birthDate } : {}),
          ...(person.deathDate ? { deathDate: person.deathDate } : {}),
          nationality: person.country,
          ...(portrait ? { image: absoluteUrl(portrait.src) } : {}),
          sameAs: person.references.map((r) => r.url),
        }}
      />
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgb(201_165_92/0.10),transparent_60%)]" aria-hidden="true" />
        <div className="container-page grid gap-12 pb-12 pt-36 md:pt-44 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-20">
          <div>
            <Breadcrumbs
              trail={[
                { label: "People", href: "/people" },
                { label: person.name, href: `/people/${slug}` },
              ]}
              className="mb-10"
            />
            <Enter>
              <p className="eyebrow">{person.fields.join(" · ")}</p>
              <h1 className="display mt-4 text-balance text-6xl text-parchment md:text-7xl lg:text-8xl">{person.name}</h1>
              <p className="mt-5 font-serif text-2xl italic text-gold-bright md:text-3xl">{person.epithet}</p>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 text-sm">
                <div>
                  <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-dim">Born</dt>
                  <dd className="mt-1 text-parchment/90">
                    {person.birthDate ? formatDate(person.birthDate) : "Date not securely documented"}
                    {birthKey && (
                      <>
                        {" · "}
                        <Link href={`/on-this-day/${daySlug(birthKey)}`} className="link-gold">
                          this day
                        </Link>
                      </>
                    )}
                  </dd>
                </div>
                {person.deathDate && (
                  <div>
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-dim">Died</dt>
                    <dd className="mt-1 text-parchment/90">{formatDate(person.deathDate)}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-dim">Country</dt>
                  <dd className="mt-1 text-parchment/90">
                    {person.country} · {regionLabel[person.region]}
                  </dd>
                </div>
                {linkedDecades.length > 0 && (
                  <div>
                    <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-dim">Most active</dt>
                    <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                      {linkedDecades.map((d) => (
                        <Link
                          key={d.slug}
                          href={`/decades/${d.slug}`}
                          className="font-serif text-lg hover:underline"
                          style={{ color: decadeTheme(d.slug).accent }}
                        >
                          {d.slug}
                        </Link>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </Enter>
          </div>
          {portrait && (
            <Enter delay={0.15}>
              <ArchiveFigure image={portrait} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 24rem, 100vw" priority />
            </Enter>
          )}
        </div>
      </header>

      <div className="container-page mt-8">
        <Reveal className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 className="eyebrow">A life in brief</h2>
          <div className="prose-museum">
            {person.bio.map((p, i) => (
              <p key={p} className={i === 0 ? "!text-xl !leading-relaxed !text-parchment" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </div>

      {linkedEvents.length > 0 && (
        <section aria-labelledby="person-events" className="container-page mt-24">
          <p className="eyebrow">In the timeline</p>
          <h2 id="person-events" className="display mt-3 text-4xl text-parchment">
            Events connected to {person.name.split(" ").slice(-1)[0]}
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {linkedEvents.slice(0, 6).map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        </section>
      )}

      {birthYear && lifetime.length > 2 && (
        <section aria-labelledby="lifetime-h" className="mt-24 border-y border-line bg-ink-950/60 py-16 md:py-20" data-testid="lifetime">
          <div className="container-page">
            <p className="eyebrow">The world in one lifetime</p>
            <h2 id="lifetime-h" className="display mt-3 max-w-3xl text-balance text-4xl text-parchment md:text-5xl">
              What {surname} lived through
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              The turning points of {birthYear < site.firstYear ? site.firstYear : birthYear}–{person.deathDate ? lastYear : "today"} in the archive, with {person.name}’s age in
              each year. Being alive at the time is not the same as taking part; the events the archive links to {surname} are marked.
              {birthYear < site.firstYear ? ` The archive begins in ${site.firstYear}.` : ""}
            </p>
            <div className="mt-10">
              <LifeLedger birthYear={birthYear} events={lifetime} marked={linkedSlugs} markLabel="Linked to this life" subject={person.name} />
            </div>
            <Link href={`/connections?at=person:${slug}`} className="btn btn-ghost mt-10">
              See {surname}’s connections <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <div className="container-page mt-24">
        <References references={person.references} />
      </div>

      {others.length > 0 && (
        <nav aria-labelledby="more-people" className="container-page mt-16">
          <h2 id="more-people" className="eyebrow">
            More people
          </h2>
          <ul className="mt-5 grid gap-x-12 border-t border-line-strong sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link href={`/people/${p.slug}`} className="group grid gap-x-6 py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-baseline">
                  <span className="font-serif text-2xl leading-tight text-parchment group-hover:text-gold-bright md:text-3xl">{p.name}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-dim lg:text-right">{p.epithet}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
