import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArchiveFigure, Backdrop, ImageCredit } from "@/components/archive-figure";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EventCard } from "@/components/event-card";
import { LifeLedger } from "@/components/life-ledger";
import { Enter, Reveal } from "@/components/motion";
import { Pager } from "@/components/pager";
import { ShareBar } from "@/components/share-bar";
import { YearForm } from "@/components/year-form";
import { allTechItems, eventsBetween, eventsInYear, getDecade, getImage, getYear, lifeFeatures, techCategories } from "@/lib/content";
import { decadeSlugOf } from "@/lib/dates";
import { decadeTheme } from "@/lib/decade-themes";
import { site } from "@/lib/site";

function parseYear(raw: string): number | undefined {
  if (!/^\d{4}$/.test(raw)) return undefined;
  const year = Number(raw);
  return year >= site.firstYear && year <= site.lastYear ? year : undefined;
}

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: site.lastYear - site.firstYear + 1 }, (_, i) => ({ year: String(site.firstYear + i) }));
}

export async function generateMetadata({ params }: PageProps<"/time-machine/[year]">): Promise<Metadata> {
  const { year: raw } = await params;
  const year = parseYear(raw);
  if (!year) return {};
  const entry = getYear(year);
  const title = `The World in ${year}: Born in ${year}`;
  const description = entry?.world[0]
    ? `${year} at a glance. ${entry.world[0]} Plus the music, technology, Nigerian and African history of ${year}.`
    : `What the world was like in ${year}: events, music, technology and everyday life.`;
  return {
    title,
    description,
    alternates: { canonical: `/time-machine/${year}` },
    openGraph: { type: "article", title: `The world in ${year}`, description, url: `/time-machine/${year}` },
  };
}

const kicker = "text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent";

/** A run of short entries set as type: a hairline above each, nothing around them. */
function Entries({ items, size = "text-xl md:text-[1.4rem]" }: { items: string[]; size?: string }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => (
        <li key={item} className={`py-5 font-serif leading-snug text-parchment/95 first:pt-0 last:pb-0 ${size}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function YearPage({ params }: PageProps<"/time-machine/[year]">) {
  const { year: raw } = await params;
  const year = parseYear(raw);
  if (!year) notFound();

  const entry = getYear(year);
  const decadeSlug = decadeSlugOf(year);
  const decade = getDecade(decadeSlug);
  const theme = decadeTheme(decadeSlug);
  const hero = getImage(`decade:${decadeSlug}`);
  const yearEvents = eventsInYear(year);
  const world = entry ? (entry.world.slice(1).length ? entry.world.slice(1) : entry.world) : [];

  const lifetime = eventsBetween(year, site.lastYear);
  const milestones = [10, 18, 25, 40, 60]
    .map((age) => ({ age, year: year + age, headline: getYear(year + age)?.world[0] }))
    .filter((m): m is { age: number; year: number; headline: string } => Boolean(m.headline));

  // The newest exhibit in each gallery that already existed, and the next one still to come.
  const tech = techCategories
    .map((category) => {
      const items = [...category.items].sort((a, b) => a.year - b.year);
      return { category, latest: items.filter((i) => i.year <= year).at(-1), next: items.find((i) => i.year > year) };
    })
    .filter((t) => t.latest || t.next);
  // Photographs that belong to this year: a Nigerian event from it, and the newest machine the museum holds by then.
  const nigeriaEvent = yearEvents.find((e) => e.nigeria && getImage(`event:${e.slug}`));
  const newestMachine = tech
    .flatMap((t) => (t.latest && getImage(`tech:${t.latest.id}`) ? [{ item: t.latest, category: t.category }] : []))
    .sort((a, b) => b.item.year - a.item.year)[0];
  const scenes = {
    nigeria: nigeriaEvent && getImage(`event:${nigeriaEvent.slug}`),
    technology: newestMachine && getImage(`tech:${newestMachine.item.id}`),
  };
  const existing = allTechItems().filter((t) => t.item.year <= year).length;
  // The everyday-life feature closest in time, if one is within fifteen years.
  const life = [...lifeFeatures].sort((a, b) => Math.abs(a.year - year) - Math.abs(b.year - year)).filter((f) => Math.abs(f.year - year) <= 15).slice(0, 2);

  const born = (entry?.born ?? []).map((b) => {
    const [name, ...rest] = b.split(" — ");
    return { name, role: rest.join(" — ") };
  });

  return (
    <article style={{ "--accent": theme.accent } as CSSProperties}>
      <header className="group relative isolate flex min-h-[88vh] items-end overflow-hidden">
        <Backdrop image={hero} priority />
        <div className={`motif ${theme.motif}`} aria-hidden="true" />
        <div className="container-page relative w-full pb-14 pt-40">
          <Breadcrumbs
            trail={[
              { label: "Time Machine", href: "/time-machine" },
              { label: String(year), href: `/time-machine/${year}` },
            ]}
            className="mb-8"
          />
          <Enter>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">Personal time machine</p>
            <h1 className="mt-3">
              <span className="block font-serif text-2xl text-parchment/90 md:text-3xl">The world in</span>
              <span className="display block text-[8rem] leading-[0.82] tabular-nums text-accent sm:text-[12rem] lg:text-[17rem]">
                {year}
              </span>
            </h1>
            {entry?.world[0] && (
              <p className="mt-6 max-w-3xl text-balance font-serif text-2xl leading-snug text-parchment md:text-3xl">
                {entry.world[0]}
              </p>
            )}
          </Enter>
          <Enter delay={0.2} className="mt-9">
            <ShareBar title={`The world in ${year} — CHRONOS`} text={`This is the world I was born into: ${year}.`} />
            <Link
              href={`/compare?mode=years&a=${year}&b=${year === site.lastYear ? site.firstYear : site.lastYear}`}
              className="link-gold mt-5 inline-block text-sm"
            >
              Compare {year} with another year
            </Link>
          </Enter>
          {hero && (
            <p className="mt-10 max-w-3xl text-[0.7rem] leading-relaxed text-parchment/60">
              A scene from the {decadeSlug}. {hero.caption} <ImageCredit image={hero} />
            </p>
          )}
        </div>
      </header>

      {entry ? (
        <>
          {/* The front page: the world as the lead, Africa in the margin column. */}
          <section aria-labelledby="world-h" className="container-page mt-16 md:mt-24">
            <div className={`grid gap-x-16 gap-y-14 ${entry.africa.length ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]" : ""}`}>
              <Reveal>
                <h2 id="world-h" className={kicker}>
                  Around the world
                </h2>
                <ol className="mt-6">
                  {world.map((item, n) => (
                    <li key={item} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 border-t border-line py-6 first:border-t-line-strong">
                      <span className="pt-1 font-serif text-lg tabular-nums text-accent/70" aria-hidden="true">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                      <p className={`font-serif leading-snug text-parchment ${n === 0 ? "text-2xl md:text-[2rem]" : "text-xl md:text-2xl"}`}>{item}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
              {entry.africa.length > 0 && (
                <Reveal as="section" delay={0.08} aria-labelledby="africa-h" className="border-l border-accent/40 pl-6 md:pl-8 lg:mt-1">
                  <h2 id="africa-h" className={kicker}>
                    Across Africa
                  </h2>
                  <div className="mt-6">
                    <Entries items={entry.africa} />
                  </div>
                </Reveal>
              )}
            </div>
          </section>

          {/* Nigeria has its own band: the country's name is the anchor. */}
          {entry.nigeria.length > 0 && (
            <section aria-labelledby="nigeria-h" className="mt-20 border-y border-line bg-ink-950/60 py-16 md:mt-28 md:py-24">
              <div className={`container-page grid gap-x-16 gap-y-12 ${scenes.nigeria ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]" : ""}`}>
                <Reveal>
                  <h2 id="nigeria-h">
                    <span className={kicker}>{year < 1914 ? "In the territories that became" : `In ${year}`}</span>
                    <span className="display mt-2 block text-7xl text-accent sm:text-8xl lg:text-9xl">Nigeria</span>
                  </h2>
                  <div className="mt-10 max-w-3xl">
                    <Entries items={entry.nigeria} size="text-2xl md:text-3xl" />
                  </div>
                </Reveal>
                {scenes.nigeria && (
                  <Reveal delay={0.08} className="lg:self-end">
                    <ArchiveFigure image={scenes.nigeria} sizes="(min-width: 1024px) 22rem, 100vw" />
                    {nigeriaEvent && (
                      <p className="mt-2 text-sm">
                        <Link href={`/events/${nigeriaEvent.slug}`} className="link-gold">
                          {nigeriaEvent.title}
                        </Link>
                      </p>
                    )}
                  </Reveal>
                )}
              </div>
            </section>
          )}

          {/* Sound, then machines: each led by a photograph from the decade where one is held. */}
          <section aria-labelledby="radio-h" className="container-page mt-20 md:mt-28">
            <Reveal className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <div>
                <p className={kicker}>The sound of {year}</p>
                <h2 id="radio-h" className="display mt-3 text-5xl text-parchment md:text-6xl">
                  On the radio
                </h2>
              </div>
              <div className="border-t border-line-strong pt-6">
                <Entries items={entry.music} size="text-2xl md:text-[1.7rem]" />
              </div>
            </Reveal>
          </section>

          {entry.entertainment.length > 0 && (
            <section aria-labelledby="screen-h" className="container-page mt-20">
              <Reveal>
                <h2 id="screen-h" className={`${kicker} border-t border-line-strong pt-5`}>
                  Screen, page &amp; stadium
                </h2>
                <ul className="mt-6 grid gap-y-6 md:grid-flow-col md:auto-cols-fr md:divide-x md:divide-line">
                  {entry.entertainment.map((item) => (
                    <li key={item} className="font-serif text-xl leading-snug text-parchment/95 md:px-8 md:first:pl-0 md:last:pr-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          )}

          <section aria-labelledby="science-h" className="container-page mt-20 md:mt-28">
            <div className={`grid items-start gap-x-16 gap-y-10 ${scenes.technology ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]" : ""}`}>
              <Reveal>
                <p className={kicker}>In the laboratory and the workshop</p>
                <h2 id="science-h" className="display mt-3 text-5xl text-parchment md:text-6xl">
                  Technology &amp; science
                </h2>
                <div className="mt-8">
                  <Entries items={entry.technology} size="text-2xl md:text-[1.7rem]" />
                </div>
              </Reveal>
              {scenes.technology && (
                <Reveal delay={0.06}>
                  <ArchiveFigure image={scenes.technology} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 26rem, 100vw" />
                  {newestMachine && (
                    <p className="mt-2 text-sm text-muted">
                      The newest exhibit in the museum by {year}:{" "}
                      <Link href={`/technology/${newestMachine.category.slug}#${newestMachine.item.id}`} className="link-gold">
                        {newestMachine.item.name}
                      </Link>
                      , {newestMachine.item.year}.
                    </p>
                  )}
                </Reveal>
              )}
            </div>
          </section>

          {decade && decade.fashion.length > 0 && (
            <section aria-labelledby="look-h" className="container-page mt-20 md:mt-28">
              <Reveal>
                <h2 id="look-h" className={kicker}>
                  What the {decadeSlug} looked like
                </h2>
                <p className="mt-2 text-xs text-dim">Fashion moves by the decade rather than the year.</p>
              </Reveal>
              <div className="mt-8 space-y-10">
                {decade.fashion.slice(0, 2).map((f, n) => (
                  <Reveal key={f.title} delay={n * 0.06} className={`grid gap-x-12 gap-y-3 md:grid-cols-2 ${n % 2 ? "md:[&>*:first-child]:order-2 md:[&>*:first-child]:text-right" : ""}`}>
                    <p className="text-balance font-serif text-4xl italic leading-[1.1] text-accent md:text-5xl">{f.title}</p>
                    <p className="max-w-[52ch] self-end leading-relaxed text-parchment/80">{f.text}</p>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <p className="container-page mt-16 font-serif text-2xl text-muted">The archive has no entry for {year} yet.</p>
      )}

      {born.length > 0 && (
        <section aria-labelledby="born-h" className="container-page mt-20 md:mt-28">
          <Reveal>
            <p className={kicker}>Your classmates in history</p>
            <h2 id="born-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
              Also born in {year}
            </h2>
          </Reveal>
          <ul className="mt-8 border-y border-line-strong">
            {born.map((b) => (
              <li key={b.name} className="grid items-baseline gap-x-10 gap-y-1 border-t border-line py-6 first:border-t-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <p className="font-serif text-4xl leading-tight text-parchment md:text-5xl">{b.name}</p>
                {b.role && <p className="leading-relaxed text-muted md:text-right">{b.role}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="tech-then" className="container-page mt-20 md:mt-28" data-testid="tech-then">
        <Reveal>
          <p className={kicker}>The machines of {year}</p>
          <h2 id="tech-then" className="display mt-3 text-4xl text-parchment md:text-5xl">
            What already existed, and what was still to come
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Drawn from the Technology Museum: {existing} of its exhibits date from {year} or earlier. An exhibit’s year is when it first appeared, not
            when most people could buy or use it; in much of the world that came years or decades later.
          </p>
        </Reveal>
        <div className="mt-10">
          <div className="hidden grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] gap-x-8 border-b border-line-strong pb-3 text-xs uppercase tracking-[0.18em] text-dim md:grid" aria-hidden="true">
            <span>Gallery</span>
            <span>Newest in {year}</span>
            <span>Still to come</span>
          </div>
          <ul>
            {tech.map(({ category, latest, next }) => (
              <li key={category.slug} className="grid gap-x-8 gap-y-3 border-b border-line py-6 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline">
                <Link href={`/technology/${category.slug}`} className="text-xs uppercase tracking-[0.18em] text-accent hover:text-parchment">
                  {category.name}
                </Link>
                {latest ? (
                  <Link href={`/technology/${category.slug}#${latest.id}`} className="group block">
                    <span className="font-serif text-2xl leading-tight text-parchment group-hover:text-accent md:text-3xl">{latest.name}</span>
                    <span className="mt-1 block text-xs text-muted">Newest in {year}: introduced {latest.year}</span>
                  </Link>
                ) : (
                  <p className="font-serif text-2xl leading-tight text-parchment/45 md:text-3xl">Nothing in this gallery yet</p>
                )}
                {next ? (
                  <p className="text-sm leading-relaxed text-dim">
                    <span className="md:sr-only">Still to come: </span>
                    <Link href={`/technology/${category.slug}#${next.id}`} className="font-serif text-xl text-parchment/75 hover:text-accent">
                      {next.name}
                    </Link>
                    <span className="mt-1 block text-xs">
                      {next.year}, {next.year - year} {next.year - year === 1 ? "year" : "years"} away
                    </span>
                  </p>
                ) : (
                  <p className="text-sm text-dim">The gallery ends here.</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {life.length > 0 && (
        <section aria-labelledby="life-then" className="container-page mt-20 md:mt-28">
          <p className={kicker}>Everyday life near {year}</p>
          <h2 id="life-then" className="display mt-3 text-4xl text-parchment md:text-5xl">
            What ordinary days were like
          </h2>
          <ul className="mt-8 grid border-t border-line-strong md:grid-cols-2 md:divide-x md:divide-line">
            {life.map((f) => (
              <li key={f.slug} className="border-b border-line md:border-b-0 md:px-10 md:first:pl-0 md:last:pr-0">
                <Link href={`/everyday-life/${f.slug}`} className="group block py-7">
                  <span className="text-xs text-dim">
                    {f.place} · {f.period}
                  </span>
                  <span className="mt-2 block text-balance font-serif text-3xl leading-snug text-parchment group-hover:text-accent md:text-4xl">{f.question}</span>
                  <span className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
                    Read the answer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-dim">These features describe a period and a place, not {year} everywhere.</p>
        </section>
      )}

      {yearEvents.length > 0 && (
        <section aria-labelledby="year-events" className="container-page mt-20">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">From the timeline</p>
          <h2 id="year-events" className="display mt-3 text-4xl text-parchment md:text-5xl">
            {year} in depth
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {yearEvents.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        </section>
      )}

      {milestones.length > 0 && (
        <section aria-labelledby="growing-up" className="mt-20 border-y border-line bg-ink-950/60 py-16">
          <div className="container-page">
            <Reveal>
              <p className={kicker}>If {year} is your year</p>
              <h2 id="growing-up" className="display mt-3 text-4xl text-parchment md:text-5xl">
                Imagine growing up from {year}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
                The leading entry in the archive for the years you would have turned ten, eighteen, twenty-five, forty and sixty. Open any of them for the full year.
              </p>
            </Reveal>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {milestones.map((m) => (
                <li key={m.age} className="border-t border-accent/50 pt-5">
                  <Link href={`/time-machine/${m.year}`} className="group block">
                    <span className="text-xs uppercase tracking-[0.18em] text-dim">At {m.age}</span>
                    <span className="display mt-1 block text-5xl text-accent">{m.year}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-parchment/80 group-hover:text-parchment">
                      {m.headline}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {lifetime.length > 1 && (
        <section aria-labelledby="lifetime-h" className="container-page mt-20" data-testid="lifetime">
          <Reveal>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">A life alongside history</p>
            <h2 id="lifetime-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
              How old you were when it happened
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              Every event in the archive from {year} onward, {lifetime.length} of them, beside the age of someone born that year. Ages count whole
              years, so yours may be one less if your birthday came later in the year.
            </p>
          </Reveal>
          <div className="mt-10">
            <LifeLedger birthYear={year} events={lifetime} />
          </div>
        </section>
      )}

      {decade && (
        <section aria-labelledby="decade-link" className="relative isolate mt-20 overflow-hidden border-y border-line md:mt-28">
          <div className={`motif ${theme.motif} -z-10`} aria-hidden="true" />
          <Link href={`/decades/${decade.slug}`} className="group container-page block py-16 md:py-24">
            <p className={kicker}>Step into the whole decade</p>
            <h2 id="decade-link" className="mt-4">
              <span className="display block text-7xl text-accent sm:text-8xl lg:text-9xl">{decade.slug}</span>
              <span className="display mt-2 block text-4xl text-parchment group-hover:text-accent md:text-5xl">{decade.title}</span>
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{decade.tagline}</p>
            <p className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
              Enter the decade <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </p>
          </Link>
        </section>
      )}

      <section aria-labelledby="another" className="container-page mt-20 print:hidden">
        <h2 id="another" className="display text-4xl text-parchment">
          Try another year
        </h2>
        <p className="mt-3 max-w-md text-muted">A parent’s year, a grandparent’s, or the year something began.</p>
        <div className="mt-8 max-w-xl">
          <YearForm min={site.firstYear} max={site.lastYear} />
        </div>
      </section>
      <Pager
        label="Adjacent years"
        className="container-page mt-16 print:hidden"
        previous={year > site.firstYear ? { href: `/time-machine/${year - 1}`, label: "Earlier", title: String(year - 1), sub: getYear(year - 1)?.world[0] } : undefined}
        next={year < site.lastYear ? { href: `/time-machine/${year + 1}`, label: "Later", title: String(year + 1), sub: getYear(year + 1)?.world[0] } : undefined}
      />
    </article>
  );
}
