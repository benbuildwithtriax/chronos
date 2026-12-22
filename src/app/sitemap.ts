import type { MetadataRoute } from "next";
import { calendar, decades, eras, events, people, techCategories, whatIfScenarios } from "@/lib/content";
import { daySlug } from "@/lib/dates";
import { absoluteUrl, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "monthly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });

  const years = Array.from({ length: site.lastYear - site.firstYear + 1 }, (_, i) => site.firstYear + i);

  return [
    page("/", 1, "daily"),
    page("/decades", 0.9),
    page("/timeline", 0.9, "weekly"),
    page("/technology", 0.9),
    page("/on-this-day", 0.8, "daily"),
    page("/what-if", 0.8),
    page("/time-machine", 0.8),
    page("/eras", 0.7),
    page("/people", 0.7),
    page("/about", 0.4),
    page("/credits", 0.2),
    ...decades.map((d) => page(`/decades/${d.slug}`, 0.9)),
    ...events.map((e) => page(`/events/${e.slug}`, 0.8)),
    ...techCategories.map((c) => page(`/technology/${c.slug}`, 0.8)),
    ...people.map((p) => page(`/people/${p.slug}`, 0.7)),
    ...eras.map((e) => page(`/eras/${e.slug}`, 0.7)),
    ...whatIfScenarios.map((s) => page(`/what-if/${s.slug}`, 0.7)),
    ...years.map((y) => page(`/time-machine/${y}`, 0.6)),
    // Only days that actually hold entries are listed.
    ...[...calendar.keys()].sort().map((key) => page(`/on-this-day/${daySlug(key)}`, 0.5)),
  ];
}
