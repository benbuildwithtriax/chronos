import { ArrowLeft, ArrowRight, Cpu, Film, Globe2, MapPin, Music2, Shirt, Sparkles, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { Backdrop, ImageCredit } from "@/components/archive-figure";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EventCard } from "@/components/event-card";
import { LifeLedger } from "@/components/life-ledger";
import { Enter, Reveal } from "@/components/motion";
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

function Panel({
  icon,
  title,
  items,
  className = "",
  note,
}: {
  icon: ReactNode;
  title: string;
  items: string[];
  className?: string;
  note?: string;
}) {
  if (!items.length) return null;
  return (
    <Reveal as="section" className={`bg-ink-900 p-7 md:p-9 ${className}`}>
      <h2 className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
        <span aria-hidden="true">{icon}</span>
        {title}
      </h2>
      {note && <p className="mt-2 text-xs text-dim">{note}</p>}
      <ul className="mt-6 space-y-5">
        {items.map((item) => (
          <li key={item} className="font-serif text-xl leading-snug text-parchment/95 md:text-[1.4rem]">
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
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
  const icon = "h-4 w-4";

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

      <div className="container-page mt-4">
        {entry ? (
          <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-6">
            <Panel
              icon={<Globe2 className={icon} strokeWidth={1.5} />}
              title="Around the world"
              items={entry.world.slice(1).length ? entry.world.slice(1) : entry.world}
              className={entry.nigeria.length ? "lg:col-span-4" : "lg:col-span-6"}
            />
            <Panel
              icon={<MapPin className={icon} strokeWidth={1.5} />}
              title={year < 1914 ? "In the territories that became Nigeria" : "In Nigeria"}
              items={entry.nigeria}
              className="lg:col-span-2"
            />
            <Panel icon={<Music2 className={icon} strokeWidth={1.5} />} title="On the radio" items={entry.music} className="lg:col-span-2" />
            <Panel icon={<Cpu className={icon} strokeWidth={1.5} />} title="Technology & science" items={entry.technology} className="lg:col-span-2" />
            <Panel icon={<Film className={icon} strokeWidth={1.5} />} title="Screen, page & stadium" items={entry.entertainment} className="lg:col-span-2" />
            <Panel icon={<Globe2 className={icon} strokeWidth={1.5} />} title="Across Africa" items={entry.africa} className="lg:col-span-3" />
            {decade && (
              <Panel
                icon={<Shirt className={icon} strokeWidth={1.5} />}
                title={`What the ${decadeSlug} looked like`}
                note="Fashion moves by the decade rather than the year."
                items={decade.fashion.slice(0, 2).map((f) => `${f.title}. ${f.text}`)}
                className={entry.africa.length ? "lg:col-span-3" : "lg:col-span-6"}
              />
            )}
          </div>
        ) : (
          <p className="plaque p-8 text-muted">The archive has no entry for {year} yet.</p>
        )}
      </div>

      {born.length > 0 && (
        <section aria-labelledby="born-h" className="container-page mt-20">
          <Reveal>
            <p className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
              <Users className={icon} strokeWidth={1.5} aria-hidden="true" /> Your classmates in history
            </p>
            <h2 id="born-h" className="display mt-3 text-4xl text-parchment md:text-5xl">
              Also born in {year}
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
            {born.map((b) => (
              <li key={b.name} className="bg-ink-900 p-7">
                <p className="font-serif text-3xl leading-tight text-parchment">{b.name}</p>
                {b.role && <p className="mt-2 text-sm leading-relaxed text-muted">{b.role}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="tech-then" className="container-page mt-20" data-testid="tech-then">
        <Reveal>
          <p className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
            <Cpu className={icon} strokeWidth={1.5} aria-hidden="true" /> The machines of {year}
          </p>
          <h2 id="tech-then" className="display mt-3 text-4xl text-parchment md:text-5xl">
            What already existed, and what was still to come
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Drawn from the Technology Museum: {existing} of its exhibits date from {year} or earlier. An exhibit’s year is when it first appeared, not
            when most people could buy or use it; in much of the world that came years or decades later.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {tech.map(({ category, latest, next }) => (
            <li key={category.slug} className="bg-ink-900 p-6">
              <Link href={`/technology/${category.slug}`} className="text-[0.68rem] uppercase tracking-[0.18em] text-dim hover:text-accent">
                {category.name}
              </Link>
              {latest ? (
                <Link href={`/technology/${category.slug}#${latest.id}`} className="group mt-2 block">
                  <span className="font-serif text-2xl leading-tight text-parchment group-hover:text-accent">{latest.name}</span>
                  <span className="mt-1 block text-xs text-muted">Newest in {year}: introduced {latest.year}</span>
                </Link>
              ) : (
                <p className="mt-2 font-serif text-2xl leading-tight text-parchment/50">Nothing in this gallery yet</p>
              )}
              {next && (
                <p className="mt-4 border-t border-dashed border-line pt-3 text-xs leading-relaxed text-dim">
                  Still to come:{" "}
                  <Link href={`/technology/${category.slug}#${next.id}`} className="text-parchment/80 hover:text-accent">
                    {next.name}
                  </Link>{" "}
                  ({next.year}, {next.year - year} {next.year - year === 1 ? "year" : "years"} away)
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {life.length > 0 && (
        <section aria-labelledby="life-then" className="container-page mt-20">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">Everyday life near {year}</p>
          <h2 id="life-then" className="display mt-3 text-4xl text-parchment md:text-5xl">
            What ordinary days were like
          </h2>
          <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2">
            {life.map((f) => (
              <li key={f.slug} className="bg-ink-900">
                <Link href={`/everyday-life/${f.slug}`} className="group block p-7 hover:bg-ink-850">
                  <span className="text-xs text-dim">
                    {f.place} · {f.period}
                  </span>
                  <span className="mt-2 block font-serif text-2xl leading-snug text-parchment group-hover:text-accent md:text-3xl">{f.question}</span>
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
              <p className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
                <Sparkles className={icon} strokeWidth={1.5} aria-hidden="true" /> If {year} is your year
              </p>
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
        <section aria-labelledby="decade-link" className="container-page mt-20">
          <Link href={`/decades/${decade.slug}`} className="group relative isolate block overflow-hidden border border-line p-8 hover:border-accent md:p-14">
            <div className={`motif ${theme.motif} -z-10`} aria-hidden="true" />
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">Step into the whole decade</p>
            <h2 id="decade-link" className="display mt-4 text-5xl text-parchment group-hover:text-accent md:text-6xl">
              The {decade.slug}: {decade.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{decade.tagline}</p>
            <p className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
              Enter the decade <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </p>
          </Link>
        </section>
      )}

      <section aria-labelledby="another" className="container-page mt-20 grid gap-12 print:hidden lg:grid-cols-2">
        <div>
          <h2 id="another" className="display text-4xl text-parchment">
            Try another year
          </h2>
          <p className="mt-3 max-w-md text-muted">A parent’s year, a grandparent’s, or the year something began.</p>
          <div className="mt-8">
            <YearForm min={site.firstYear} max={site.lastYear} />
          </div>
        </div>
        <nav aria-label="Adjacent years" className="grid grid-cols-2 gap-px self-end border border-line bg-line">
          {year > site.firstYear ? (
            <Link href={`/time-machine/${year - 1}`} className="group bg-ink-900 p-7 hover:bg-ink-850">
              <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-dim">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Earlier
              </span>
              <span className="display mt-2 block text-5xl text-parchment group-hover:text-accent">{year - 1}</span>
            </Link>
          ) : (
            <span className="bg-ink-900" />
          )}
          {year < site.lastYear ? (
            <Link href={`/time-machine/${year + 1}`} className="group bg-ink-900 p-7 text-right hover:bg-ink-850">
              <span className="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.18em] text-dim">
                Later <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="display mt-2 block text-5xl text-parchment group-hover:text-accent">{year + 1}</span>
            </Link>
          ) : (
            <span className="bg-ink-900" />
          )}
        </nav>
      </section>
    </article>
  );
}
