import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { getImage, people } from "@/lib/content";
import type { Person } from "@/lib/types";

export const metadata: Metadata = {
  title: "People Who Shaped the Modern World",
  description:
    "Profiles of writers, scientists, musicians, activists and statesmen from Nigeria, Africa and around the world, linked to the events and decades they shaped.",
  alternates: { canonical: "/people" },
};

function PersonCard({ person }: { person: Person }) {
  const portrait = getImage(`person:${person.slug}`);
  return (
    <Link href={`/people/${person.slug}`} className="group block">
      {portrait ? (
        <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="photo photo-zoom object-cover object-top"
          />
        </div>
      ) : (
        <div className="flex aspect-[4/5] items-end border border-line bg-ink-850 p-5" aria-hidden="true">
          <span className="display text-7xl text-gold/25 transition-colors group-hover:text-gold/45">
            {person.name
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("")}
          </span>
        </div>
      )}
      <h3 className="mt-4 font-serif text-2xl leading-tight text-parchment group-hover:text-gold-bright">{person.name}</h3>
      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-gold">
        {person.lifespan} · {person.country}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{person.epithet}</p>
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
      <div className="container-page space-y-20">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`${g.id}-h`}>
            <h2 id={`${g.id}-h`} className="display border-b border-line-strong pb-4 text-4xl text-parchment">
              {g.title}
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {g.list.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 4) * 0.04}>
                  <PersonCard person={p} />
                </Reveal>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
