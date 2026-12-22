import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { SearchBox } from "@/components/search-box";
import { buildSearchIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "Search the Archive",
  description: "Search CHRONOS for events, people, decades, technology exhibits and alternate histories.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  const index = buildSearchIndex();
  return (
    <>
      <PageHero
        eyebrow="Search"
        title="Search the archive"
        lede={`${index.length} entries: events, people, decades, eras, technology exhibits and scenarios.`}
        trail={[{ label: "Search", href: "/search" }]}
      />
      <div className="container-page">
        <Suspense fallback={<p className="text-muted">Loading search…</p>}>
          <SearchBox index={index} />
        </Suspense>
      </div>
    </>
  );
}
