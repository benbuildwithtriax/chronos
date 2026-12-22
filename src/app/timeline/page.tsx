import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { TimelineExplorer, type TimelineEvent } from "@/components/timeline-explorer";
import { categoryMeta, categoryOrder, events, eventYear, getImage, isAfrican, journeysThrough, regionLabel } from "@/lib/content";
import { formatDateRange } from "@/lib/dates";

export const metadata: Metadata = {
  title: "World Events Timeline",
  description:
    "An interactive chronological timeline of world history from 1900 to today. Filter by politics, technology, science, culture, economics, conflicts, space, medicine and African history.",
  alternates: { canonical: "/timeline" },
};

export default function TimelinePage() {
  // How many other entries point at each event.
  const inbound = new Map<string, number>();
  for (const e of events) for (const r of e.related) inbound.set(r, (inbound.get(r) ?? 0) + 1);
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
      region: e.region,
      landmark: (inbound.get(e.slug) ?? 0) + journeysThrough("event", e.slug).length * 2 >= 7,
      image: image ? { src: image.src, alt: image.alt } : undefined,
    };
  });
  const regions = Object.entries(regionLabel)
    .filter(([slug]) => events.some((e) => e.region === slug))
    .map(([slug, label]) => ({ slug, label }));
  const categories = categoryOrder.map((c) => ({ slug: c, label: categoryMeta[c].plural }));

  return (
    <>
      <PageHero
        eyebrow="World events timeline"
        title="One century, in order"
        lede={`${events.length} turning points from ${eventYear(events[0])} to ${eventYear(events[events.length - 1])}, each with its background, consequences and sources. Filter by theme, region and decade, search it, or change the zoom.`}
        trail={[{ label: "Timeline", href: "/timeline" }]}
      />
      <Suspense fallback={<div className="container-page py-24 text-muted">Loading the timeline…</div>}>
        <TimelineExplorer events={data} categories={categories} regions={regions} />
      </Suspense>
    </>
  );
}
