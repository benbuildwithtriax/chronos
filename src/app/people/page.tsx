import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getImage, people } from "@/lib/content";
import type { Person } from "@/lib/types";

export const metadata: Metadata = {
  title: "People Who Shaped the Modern World",
  description:
    "Profiles of writers, scientists, musicians, activists and statesmen from Nigeria, Africa and around the world, linked to the events and decades they shaped.",
  alternates: { canonical: "/people" },
};

/** One life as a line in the register: a small portrait, then the name, dates and what they are remembered for. */
function PersonRow({ person }: { person: Person }) {
  const portrait = getImage(`person:${person.slug}`);
  return (
    <Link href={`/people/${person.slug}`} className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-x-6 py-6">
      {portrait ? (
        <span className="relative block aspect-[4/5] overflow-hidden bg-ink-800">
          <Image src={portrait.src} alt={portrait.alt} fill sizes="88px" className="photo photo-zoom object-cover object-top" />
        </span>
      ) : (
        <span className="display block border-t border-line-strong pt-2 text-4xl text-gold/40" aria-hidden="true">
          {person.name
            .split(" ")
            .map((w) => w[0])
            .slice(0, 2)
            .join("")}
        </span>
      )}
      <span>
        <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-gold">
          {person.lifespan} · {person.country}
        </span>
        <span className="mt-1.5 block font-serif text-3xl leading-tight text-parchment group-hover:text-gold-bright">{person.name}</span>
        <span className="mt-2 block text-sm leading-relaxed text-muted">{person.epithet}</span>
      </span>
    </Link>
  );
}

export default function PeoplePage() {
  const groups = [
    { id: "nigeria", title: "Nigeria", list: people.filter((p) => p.country === "Nigeria") },
    { id: "africa", title: "Across Africa", list: people.filter((p) => p.region === "africa" && p.country !== "Nigeria") },
    { id: "world", title: "The wider world", list: people.filter((p) => p.region !== "africa") },
  ].filter((g) => g.list.length);

  return (
    <>
      <PageHero
        eyebrow="Important personalities"
        title="The people in the story"
        lede={`${people.length} lives that bent the course of the last century: who they were, what they did, and where they appear in the timeline.`}
        trail={[{ label: "People", href: "/people" }]}
      />
      <div className="container-page">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`${g.id}-h`} className="grid gap-x-14 gap-y-8 border-t border-line-strong py-12 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 id={`${g.id}-h`} className="display text-4xl text-parchment md:text-5xl">
                {g.title}
              </h2>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-dim">
                {g.list.length} {g.list.length === 1 ? "life" : "lives"}
              </p>
            </div>
            <ul className="gap-x-14 border-t border-line md:columns-2">
              {g.list.map((p) => (
                <li key={p.slug} className="break-inside-avoid border-b border-line">
                  <PersonRow person={p} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
