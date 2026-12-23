/** Prepares Atlas data on the server: places grouped into map points, states with projected sites. */
import type { AtlasState } from "@/components/atlas/africa-atlas";
import type { AtlasPoint } from "@/components/atlas/world-atlas";
import { civilizations, events, eventYear, getEvent, placeOfEvent, sitesOfCivilization, unplacedEvents } from "./content";
import { formatDateRange } from "./dates";
import { project } from "./geo";

export const placeKey = (name: string) =>
  name
    .split(",")[0]
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Every placed event, grouped by the point it is marked at. */
export function atlasPoints(): AtlasPoint[] {
  const points = new Map<string, AtlasPoint>();
  for (const e of events) {
    const place = placeOfEvent(e.slug);
    if (!place) continue;
    const id = `${place.lat},${place.lon}`;
    let point = points.get(id);
    if (!point) {
      point = { key: placeKey(place.name), name: place.name, ...project(place.lat, place.lon), events: [] };
      points.set(id, point);
    }
    point.events.push({ slug: e.slug, title: e.title, year: eventYear(e), date: formatDateRange(e.date, e.endDate), categories: e.categories, area: place.area });
  }
  // Draw busy places first so a small neighbouring mark stays clickable on top.
  return [...points.values()].sort((a, b) => b.events.length - a.events.length);
}

export function atlasUnplaced() {
  return Object.entries(unplacedEvents).flatMap(([slug, reason]) => {
    const e = getEvent(slug);
    return e ? [{ slug, title: e.title, year: eventYear(e), reason }] : [];
  });
}

/** The Africa gallery as map states, oldest first. */
export function atlasStates(): AtlasState[] {
  return civilizations.flatMap((c) => {
    const s = sitesOfCivilization(c.slug);
    if (!s) return [];
    return [
      {
        slug: c.slug,
        name: c.name,
        period: c.period,
        region: c.region,
        summary: c.summary,
        from: s.from,
        to: s.to,
        sites: s.sites.map((site) => ({ name: site.name, note: site.note, ...project(site.lat, site.lon) })),
      },
    ];
  });
}

/** Link to the Atlas with an event's place selected and the map framed on its region. */
export function atlasHref(slug: string): string | undefined {
  const place = placeOfEvent(slug);
  const event = getEvent(slug);
  if (!place || !event) return undefined;
  const view = { africa: "africa", europe: "europe", americas: "americas", asia: "asia" }[event.region as string];
  return `/atlas?${view ? `view=${view}&` : ""}place=${placeKey(place.name)}`;
}
