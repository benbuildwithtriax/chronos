import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { TimelineExplorer, type TimelineEvent } from "@/components/timeline-explorer";
import { categoryMeta, categoryOrder, events, eventYear, getImage, isAfrican } from "@/lib/content";
import { formatDateRange } from "@/lib/dates";

export const metadata: Metadata = {
  title: "World Events Timeline",
  description:
    "An interactive chronological timeline of world history from 1900 to today. Filter by politics, technology, science, culture, economics, conflicts, space, medicine and African history.",
  alternates: { canonical: "/timeline" },
};

export default function TimelinePage() {
  const data: TimelineEvent[] = events.map((e) => {
    const image = getImage(`event:${e.slug}`);
    return {
      slug: e.slug,
      title: e.title,
      year: eventYear(e),
      date: formatDateRange(e.date, e.endDate),
      location: e.location,
      summary: e.summary,
      categories: e.categories,
      african: isAfrican(e),
      nigeria: Boolean(e.nigeria),
      image: image ? { src: image.src, alt: image.alt } : undefined,
    };
  });
  const categories = categoryOrder.map((c) => ({ slug: c, label: categoryMeta[c].plural }));

  return (
    <>
      <PageHero
        eyebrow="World events timeline"
        title="One century, in order"
        lede={`${events.length} turning points from ${eventYear(events[0])} to ${eventYear(events[events.length - 1])}, each with its background, consequences and sources. Filter the record by theme.`}
        trail={[{ label: "Timeline", href: "/timeline" }]}
      />
      <Suspense fallback={<div className="container-page py-24 text-muted">Loading the timeline…</div>}>
        <TimelineExplorer events={data} categories={categories} />
      </Suspense>
    </>
  );
}
