import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { SearchBox } from "@/components/search-box";
import { buildSearchIndex } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search the Archive",
  description: "Search CHRONOS by question, person, place, year or invention: events, people, years, decades, technology, African history, everyday life and journeys.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  const index = buildSearchIndex();
  return (
    <>
      <PageHero
        eyebrow="Search"
        title="Search the archive"
        lede={`${index.length} entries. Ask in plain words or search a name, a place or a year. Every answer is drawn from the archive itself.`}
        trail={[{ label: "Search", href: "/search" }]}
      />
      <div className="container-page">
        <Suspense fallback={<p className="text-muted">Loading search…</p>}>
          <SearchBox index={index} minYear={site.firstYear} maxYear={site.lastYear} />
        </Suspense>
      </div>
    </>
  );
}
