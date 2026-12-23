import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArchiveFigure, Backdrop, ImageCredit } from "@/components/archive-figure";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Enter, Reveal } from "@/components/motion";
import { Pager } from "@/components/pager";
import { References } from "@/components/references";
import { SectionNav } from "@/components/section-nav";
import {
  adjacentDecades,
  decades,
  decadeSections,
  eventsInDecade,
  getDecade,
  getEvent,
  getImage,
  getPerson,
} from "@/lib/content";
import { decadeTheme, decadeVoice, type DecadeVoice } from "@/lib/decade-themes";
import { absoluteUrl, site } from "@/lib/site";
import type { ArchiveImage, DecadeItem } from "@/lib/types";

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return decades.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/decades/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const decade = getDecade(slug);
  if (!decade) return {};
  const title = `The ${decade.slug}: ${decade.title}`;
  const description = `${decade.tagline} World events, Africa, Nigeria, technology, music, fashion and everyday life in the ${decade.slug}.`;
  const image = getImage(`decade:${slug}`);
  return {
    title,
    description,
    alternates: { canonical: `/decades/${slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/decades/${slug}`,
      ...(image ? { images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } : {}),
    },
  };
}

function itemHref(item: DecadeItem): string | undefined {
  if (item.event && getEvent(item.event)) return `/events/${item.event}`;
  if (item.person && getPerson(item.person)) return `/people/${item.person}`;
  return undefined;
}

function ItemTitle({ item, className }: { item: DecadeItem; className: string }) {
  const href = itemHref(item);
  if (!href) return <h3 className={className}>{item.title}</h3>;
  return (
    <h3 className={className}>
      <Link href={href} className="group/link inline-flex items-baseline gap-1.5 hover:text-accent">
        <span className="underline decoration-line-strong underline-offset-[5px] group-hover/link:decoration-accent">
          {item.title}
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 self-center text-accent" aria-hidden="true" />
      </Link>
    </h3>
  );
}

/** Rows: the date in the margin, the story beside it. */
function Ledger({ items }: { items: DecadeItem[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.title} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
          <p className="font-serif text-2xl leading-tight text-accent">{item.when ?? "—"}</p>
          <div>
            <ItemTitle item={item} className="font-serif text-2xl leading-snug text-parchment" />
            <p className="mt-2 max-w-[64ch] leading-relaxed text-parchment/75">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Chronicle: dates hung on a line, for a decade's inventions in the order they arrived. */
function Chronicle({ items }: { items: DecadeItem[] }) {
  return (
    <ol>
      {items.map((item) => (
        <li key={item.title} className="grid md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
          <p className="display pb-2 text-4xl text-accent md:pr-10 md:text-right md:text-5xl">{item.when ?? "Through the decade"}</p>
          <div className="relative ml-1.5 border-l border-accent/40 pb-12 pl-8 md:ml-0 md:pl-10">
            <span className="absolute -left-[5px] top-3 h-[9px] w-[9px] rotate-45 bg-accent md:top-5" aria-hidden="true" />
            <ItemTitle item={item} className="font-serif text-2xl leading-snug text-parchment md:pt-2 md:text-3xl" />
            <p className="mt-2 max-w-[62ch] text-lg leading-relaxed text-parchment/75">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Programme: the title leads, as on a record sleeve or a cinema bill. */
function Programme({ items }: { items: DecadeItem[] }) {
  return (
    <ul className="border-t border-line-strong">
      {items.map((item) => (
        <li key={item.title} className="grid gap-x-14 gap-y-3 border-b border-line py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-baseline">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-accent">{item.when ?? "Through the decade"}</p>
            <ItemTitle item={item} className="mt-2 text-balance font-serif text-3xl italic leading-[1.15] text-parchment md:text-4xl" />
          </div>
          <p className="max-w-[60ch] leading-relaxed text-parchment/75">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Statements: each look of the decade as a headline with its explanation beside it, alternating sides. */
function Statements({ items }: { items: DecadeItem[] }) {
  return (
    <ul className="space-y-12 md:space-y-16">
      {items.map((item, n) => (
        <li
          key={item.title}
          className={`grid gap-x-14 gap-y-4 md:grid-cols-2 md:items-end ${n % 2 ? "md:[&>*:first-child]:order-2 md:[&>*:first-child]:text-right" : ""}`}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-accent">{item.when ?? "Through the decade"}</p>
            <ItemTitle item={item} className="mt-2 text-balance font-serif text-4xl leading-[1.08] text-parchment md:text-5xl" />
          </div>
          <p className="max-w-[54ch] border-t border-line pt-4 leading-relaxed text-parchment/80">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Columns: numbered observations flowing down two columns, as in a journal. */
function Columns({ items }: { items: DecadeItem[] }) {
  return (
    <ol className="gap-x-16 md:columns-2 md:[column-rule:1px_solid_var(--color-line)]">
      {items.map((item, n) => (
        <li key={item.title} className="mb-10 grid break-inside-avoid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3">
          <span className="pt-0.5 font-serif text-xl tabular-nums text-accent/70" aria-hidden="true">
            {String(n + 1).padStart(2, "0")}
          </span>
          <div>
            <ItemTitle item={item} className="font-serif text-2xl leading-snug text-parchment" />
            {item.when && <p className="mt-1 text-xs uppercase tracking-[0.18em] text-accent">{item.when}</p>}
            <p className="mt-2 leading-relaxed text-parchment/75">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Section heading in the decade's own voice: engraved, poster or screen. */
function SectionHeading({ id, index, label, voice }: { id: string; index: number; label: string; voice: DecadeVoice }) {
  if (voice === "print") {
    return (
      <div className="border-b-[3px] border-double border-accent/50 pb-5 text-center">
        <p className="font-serif text-xl tracking-[0.3em] text-accent" aria-hidden="true">
          {ROMAN[index - 1] ?? index}
        </p>
        <h2 id={id} className="display mt-2 text-4xl text-parchment md:text-5xl">
          {label}
        </h2>
      </div>
    );
  }
  if (voice === "digital") {
    return (
      <div className="flex items-baseline gap-5 border-b border-accent/50 pb-4">
        <span className="font-mono text-sm tabular-nums text-accent" aria-hidden="true">
          {String(index).padStart(2, "0")}/
        </span>
        <h2 id={id} className="text-3xl font-light uppercase tracking-[0.14em] text-parchment md:text-4xl">
          {label}
        </h2>
      </div>
    );
  }
  return (
    <div className="flex items-end gap-5">
      <span className="display text-6xl leading-none text-transparent [-webkit-text-stroke:1px_var(--accent)] md:text-8xl" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>
      <h2 id={id} className="display pb-1 text-4xl italic text-parchment md:text-6xl">
        {label}
      </h2>
    </div>
  );
}

function SectionShell({
  id,
  index,
  label,
  children,
  image,
  voice,
}: {
  id: string;
  index: number;
  label: string;
  children: React.ReactNode;
  image?: ArchiveImage;
  voice: DecadeVoice;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="container-page scroll-mt-36 py-14 md:py-20">
      <Reveal>
        <SectionHeading id={`${id}-h`} index={index} label={label} voice={voice} />
      </Reveal>
      <Reveal className="mt-10" delay={0.05}>
        {image ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-14">
            <div>{children}</div>
            <ArchiveFigure image={image} sizes="(min-width: 1024px) 24rem, 100vw" className="lg:sticky lg:top-40 lg:self-start" />
          </div>
        ) : (
          children
        )}
      </Reveal>
    </section>
  );
}

export default async function DecadePage({ params }: PageProps<"/decades/[slug]">) {
  const { slug } = await params;
  const decade = getDecade(slug);
  if (!decade) notFound();

  const theme = decadeTheme(slug);
  const hero = getImage(`decade:${slug}`);
  const decadeEvents = eventsInDecade(slug);
  const { previous, next } = adjacentDecades(slug);

  const nav = [
    { id: "overview", label: "Overview" },
    ...decadeSections.map((s) => ({ id: s.id, label: s.short })),
    { id: "people", label: "People" },
    ...(decadeEvents.length ? [{ id: "events", label: "Key events" }] : []),
  ];

  const sectionImages: Record<string, ArchiveImage | undefined> = {
    africa: getImage(`decade:${slug}:africa`),
    nigeria: getImage(`decade:${slug}:nigeria`),
    world: getImage(`decade:${slug}:world`),
    music: getImage(`decade:${slug}:music`),
    technology: getImage(`decade:${slug}:technology`),
  };

  return (
    <article style={{ "--accent": theme.accent } as CSSProperties}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `The ${decade.slug}: ${decade.title}`,
          description: decade.tagline,
          url: absoluteUrl(`/decades/${slug}`),
          inLanguage: "en-GB",
          isAccessibleForFree: true,
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          temporalCoverage: `${decade.startYear}/${decade.startYear + 9}`,
          ...(hero ? { image: absoluteUrl(hero.src) } : {}),
        }}
      />

      <header className="group relative isolate flex min-h-[92vh] items-end overflow-hidden">
        <Backdrop image={hero} priority />
        <div className={`motif ${theme.motif}`} aria-hidden="true" />
        <span
          className="display pointer-events-none absolute -right-4 top-20 select-none text-[34vw] leading-none text-transparent opacity-40 [-webkit-text-stroke:1px_var(--accent)] lg:text-[22rem]"
          aria-hidden="true"
        >
          {decade.slug.slice(2, 4)}
        </span>
        <div className="container-page relative w-full pb-14 pt-40">
          <Breadcrumbs
            trail={[
              { label: "Decades", href: "/decades" },
              { label: decade.slug, href: `/decades/${slug}` },
            ]}
            className="mb-8"
          />
          <Enter>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
              {decade.startYear} – {decade.startYear + 9}
            </p>
            <h1 className="mt-4">
              <span className="display block text-[5.5rem] leading-[0.85] text-accent sm:text-[8rem] lg:text-[11rem]">
                {decade.slug}
              </span>
              <span className="display mt-4 block max-w-4xl text-balance text-4xl text-parchment sm:text-5xl lg:text-6xl">
                {decade.title}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-parchment/85">{decade.tagline}</p>
          </Enter>
          <Enter delay={0.2}>
            <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-serif text-2xl italic text-parchment" aria-label="Themes of the decade">
              {decade.themes.map((t, n) => (
                <li key={t} className="flex items-center gap-5">
                  {n > 0 && <span className="h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden="true" />}
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href={`/compare?mode=decades&a=${decade.slug}&b=${next?.slug ?? previous?.slug ?? decade.slug}`}
              className="link-gold mt-6 inline-block text-sm"
            >
              Compare the {decade.slug} with another decade
            </Link>
          </Enter>
          {hero && (
            <p className="mt-10 max-w-3xl text-[0.7rem] leading-relaxed text-parchment/60">
              {hero.caption} <ImageCredit image={hero} />
            </p>
          )}
        </div>
      </header>

      <SectionNav sections={nav} label={`Sections of the ${decade.slug}`} />

      <section id="overview" aria-labelledby="overview-h" className="container-page scroll-mt-36 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <Reveal>
            <h2 id="overview-h" className="eyebrow !text-accent">
              The decade in brief
            </h2>
            <dl className="mt-8 space-y-6 border-l border-accent/40 pl-5">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-dim">Key events in the archive</dt>
                <dd className="font-serif text-4xl text-parchment">{decadeEvents.length}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-dim">People profiled</dt>
                <dd className="font-serif text-4xl text-parchment">{decade.people.length}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-dim">Explore a single year</dt>
                <dd className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                  {Array.from({ length: 10 }, (_, i) => decade.startYear + i)
                    .filter((y) => y <= site.lastYear)
                    .map((y) => (
                      <Link key={y} href={`/time-machine/${y}`} className="text-sm tabular-nums text-parchment/80 hover:text-accent">
                        {y}
                      </Link>
                    ))}
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-6">
              {decade.overview.map((p, i) => (
                <p
                  key={p}
                  className={
                    i === 0
                      ? "max-w-[30ch] text-balance font-serif text-3xl leading-snug text-parchment sm:max-w-3xl md:text-4xl"
                      : "max-w-[66ch] text-lg leading-relaxed text-parchment/80"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {decadeSections.map((s, i) => {
        const items = decade[s.key];
        if (!items.length) return null;
        const image = sectionImages[s.key];
        const body =
          s.key === "technology" ? (
            <Chronicle items={items} />
          ) : s.key === "music" ? (
            <Programme items={items} />
          ) : s.key === "fashion" ? (
            <Statements items={items} />
          ) : s.key === "everydayLife" ? (
            <Columns items={items} />
          ) : (
            <Ledger items={items} />
          );
        return (
          <div key={s.key} className={i % 2 === 1 ? "border-y border-line bg-ink-950/60" : undefined}>
            <SectionShell id={s.id} index={i + 1} label={s.label} image={image} voice={decadeVoice(decade.startYear)}>
              {body}
            </SectionShell>
          </div>
        );
      })}

      <section id="people" aria-labelledby="people-h" className="container-page scroll-mt-36 py-14 md:py-20">
        <Reveal>
          <p className="eyebrow !text-accent">Important personalities</p>
          <h2 id="people-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
            Faces of the {decade.slug}
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {decade.people.map((p, i) => {
            const profile = p.person ? getPerson(p.person) : undefined;
            const portrait = profile ? getImage(`person:${profile.slug}`) : undefined;
            const body = (
              <>
                {portrait ? (
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="photo photo-zoom object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] items-end border border-line bg-ink-850 p-5" aria-hidden="true">
                    <span className="display text-7xl text-accent/30">
                      {p.name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                )}
                <h3 className="mt-4 font-serif text-2xl leading-tight text-parchment group-hover:text-accent">{p.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-accent">{p.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-parchment/75">{p.text}</p>
              </>
            );
            return (
              <Reveal as="li" key={p.name} delay={(i % 4) * 0.05}>
                {profile ? (
                  <Link href={`/people/${profile.slug}`} className="group block">
                    {body}
                  </Link>
                ) : (
                  <div className="group">{body}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </section>

      {decadeEvents.length > 0 && (
        <section id="events" aria-labelledby="events-h" className="scroll-mt-36 border-y border-line bg-ink-950/60 py-14 md:py-20">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow !text-accent">Interactive timeline</p>
              <h2 id="events-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
                Key events of the {decade.slug}
              </h2>
              <p className="mt-4 max-w-2xl text-muted">
                Each event opens a full account: its background, what happened, why it mattered and what followed.
              </p>
            </Reveal>
          </div>
          <div className="no-scrollbar mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label={`Timeline of the ${decade.slug}`}>
            <ol className="container-page flex w-max gap-0 pb-4">
              {decadeEvents.map((e) => {
                const image = getImage(`event:${e.slug}`);
                return (
                  <li key={e.slug} className="relative w-72 shrink-0 border-t border-accent/50 pr-8 pt-6">
                    <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rotate-45 bg-accent" aria-hidden="true" />
                    <Link href={`/events/${e.slug}`} className="group block">
                      <span className="font-serif text-3xl text-accent">{e.date.slice(0, 4)}</span>
                      {image && (
                        <span className="relative mt-3 block aspect-[4/3] overflow-hidden bg-ink-800">
                          <Image src={image.src} alt={image.alt} fill sizes="256px" className="photo photo-zoom object-cover" />
                        </span>
                      )}
                      <span className="mt-3 block font-serif text-xl leading-snug text-parchment group-hover:text-accent">
                        {e.title}
                      </span>
                      <span className="mt-1.5 block text-xs text-dim">{e.location}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      <div className="container-page mt-16">
        <References references={decade.references} title="Sources for this decade" />
      </div>

      {/* The whole century at a glance, with this decade marked */}
      <nav aria-label="All decades" className="container-page mt-16" data-testid="decade-strip">
        <p className="eyebrow">Move through the century</p>
        <ol className="no-scrollbar mt-5 flex overflow-x-auto border-t border-line-strong">
          {decades.map((d) => {
            const here = d.slug === slug;
            return (
              <li key={d.slug} className="relative min-w-[5.5rem] flex-1">
                <span className={`absolute -top-[5px] left-0 h-[9px] w-[9px] rotate-45 border border-gold ${here ? "bg-gold" : "bg-ink-900"}`} aria-hidden="true" />
                <Link
                  href={`/decades/${d.slug}`}
                  aria-current={here ? "page" : undefined}
                  className={`block pb-2 pr-3 pt-5 font-serif text-xl transition-colors hover:text-gold-bright ${here ? "text-gold-bright" : "text-parchment/70"}`}
                >
                  {d.slug}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <Pager
        label="Other decades"
        previous={previous ? { href: `/decades/${previous.slug}`, label: "Travel back", title: previous.slug, sub: previous.title, accent: decadeTheme(previous.slug).accent } : undefined}
        next={next ? { href: `/decades/${next.slug}`, label: "Travel forward", title: next.slug, sub: next.title, accent: decadeTheme(next.slug).accent } : undefined}
      />
    </article>
  );
}
