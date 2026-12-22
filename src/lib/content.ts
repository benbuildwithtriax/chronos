/**
 * The single entry point to CHRONOS content. Pages import from here, never
 * from individual content files, so the dataset can be reorganised (or moved
 * to a database) without touching the interface.
 */
import { eventsPart1 } from "@/content/events/part-1";
import { eventsPart2 } from "@/content/events/part-2";
import { eventsPart3 } from "@/content/events/part-3";
import { decadesEarly } from "@/content/decades/early";
import { decadesMid } from "@/content/decades/mid";
import { decadesLate } from "@/content/decades/late";
import { yearsPart1 } from "@/content/years/part-1";
import { yearsPart2 } from "@/content/years/part-2";
import { people as peopleData } from "@/content/people";
import { techCategories as techData } from "@/content/technology";
import { eras as erasData } from "@/content/eras";
import { whatIfScenarios as whatIfData } from "@/content/what-if";
import { onThisDayEntries } from "@/content/on-this-day";
import imageIndex from "@/content/images.generated.json";
import { dateSortKey, decadeSlugOf, formatDate, monthDayKey, parseDate } from "./dates";
import type {
  ArchiveImage,
  Decade,
  Era,
  EventCategory,
  HistoricalEvent,
  OnThisDayKind,
  Person,
  Reference,
  Region,
  TechCategory,
  TechItem,
  WhatIfScenario,
  YearEntry,
} from "./types";

/* ───────────────────────────── Events ───────────────────────────── */

export const events: HistoricalEvent[] = [...eventsPart1, ...eventsPart2, ...eventsPart3].sort(
  (a, b) => dateSortKey(a.date) - dateSortKey(b.date),
);

const eventMap = new Map(events.map((e) => [e.slug, e]));

export function getEvent(slug: string): HistoricalEvent | undefined {
  return eventMap.get(slug);
}

export function eventYear(event: HistoricalEvent): number {
  return parseDate(event.date).year;
}

export function eventsInDecade(decadeSlug: string): HistoricalEvent[] {
  return events.filter((e) => decadeSlugOf(eventYear(e)) === decadeSlug);
}

export function eventsInYear(year: number): HistoricalEvent[] {
  return events.filter((e) => {
    const start = eventYear(e);
    return start === year;
  });
}

export function isAfrican(event: HistoricalEvent): boolean {
  return event.region === "africa" || event.categories.includes("african-history");
}

export function adjacentEvents(slug: string) {
  const i = events.findIndex((e) => e.slug === slug);
  return { previous: i > 0 ? events[i - 1] : undefined, next: i < events.length - 1 ? events[i + 1] : undefined };
}

export const categoryMeta: Record<EventCategory, { label: string; plural: string }> = {
  politics: { label: "Politics", plural: "Politics" },
  technology: { label: "Technology", plural: "Technology" },
  science: { label: "Science", plural: "Science" },
  culture: { label: "Culture", plural: "Culture" },
  economics: { label: "Economics", plural: "Economics" },
  conflicts: { label: "Conflict", plural: "Conflicts" },
  space: { label: "Space", plural: "Space exploration" },
  medicine: { label: "Medicine", plural: "Medicine" },
  "african-history": { label: "African history", plural: "African history" },
};

export const categoryOrder: EventCategory[] = [
  "politics",
  "technology",
  "science",
  "culture",
  "economics",
  "conflicts",
  "space",
  "medicine",
  "african-history",
];

export const regionLabel: Record<Region, string> = {
  africa: "Africa",
  americas: "The Americas",
  asia: "Asia",
  europe: "Europe",
  "middle-east": "Middle East",
  oceania: "Oceania",
  global: "Worldwide",
};

/* ───────────────────────────── Decades ───────────────────────────── */

export const decades: Decade[] = [...decadesEarly, ...decadesMid, ...decadesLate].sort(
  (a, b) => a.startYear - b.startYear,
);

const decadeMap = new Map(decades.map((d) => [d.slug, d]));

export function getDecade(slug: string): Decade | undefined {
  return decadeMap.get(slug);
}

export function adjacentDecades(slug: string) {
  const i = decades.findIndex((d) => d.slug === slug);
  return { previous: i > 0 ? decades[i - 1] : undefined, next: i < decades.length - 1 ? decades[i + 1] : undefined };
}

export const decadeSections = [
  { key: "world", id: "world", label: "World events", short: "World" },
  { key: "africa", id: "africa", label: "Africa", short: "Africa" },
  { key: "nigeria", id: "nigeria", label: "Nigeria", short: "Nigeria" },
  { key: "technology", id: "technology", label: "Technology", short: "Technology" },
  { key: "music", id: "music", label: "Music & entertainment", short: "Music" },
  { key: "fashion", id: "fashion", label: "Fashion & popular culture", short: "Fashion" },
  { key: "politicsEconomics", id: "politics", label: "Politics & economics", short: "Politics" },
  { key: "everydayLife", id: "everyday-life", label: "Everyday life", short: "Everyday life" },
] as const;

/* ───────────────────────────── People ───────────────────────────── */

export const people: Person[] = peopleData;

const personMap = new Map(people.map((p) => [p.slug, p]));

export function getPerson(slug: string): Person | undefined {
  return personMap.get(slug);
}

export function peopleInDecade(decadeSlug: string): Person[] {
  return people.filter((p) => p.decades.includes(decadeSlug));
}

export function eventsForPerson(slug: string): HistoricalEvent[] {
  const person = personMap.get(slug);
  const linked = new Set(person?.events ?? []);
  return events.filter((e) => linked.has(e.slug) || e.people?.includes(slug));
}

/* ─────────────────────────── Technology ─────────────────────────── */

export const techCategories: TechCategory[] = techData;

export function getTechCategory(slug: string): TechCategory | undefined {
  return techCategories.find((c) => c.slug === slug);
}

export function allTechItems(): { item: TechItem; category: TechCategory }[] {
  return techCategories.flatMap((category) => category.items.map((item) => ({ item, category })));
}

/* ────────────────────────── Years (Time Machine) ────────────────────────── */

const yearMap = new Map<number, YearEntry>([...yearsPart1, ...yearsPart2].map((y) => [y.year, y]));

export function getYear(year: number): YearEntry | undefined {
  return yearMap.get(year);
}

export const availableYears: number[] = [...yearMap.keys()].sort((a, b) => a - b);

/* ───────────────────────── Eras and What If ───────────────────────── */

export const eras: Era[] = erasData;

export function getEra(slug: string): Era | undefined {
  return eras.find((e) => e.slug === slug);
}

export const whatIfScenarios: WhatIfScenario[] = whatIfData;

export function getWhatIf(slug: string): WhatIfScenario | undefined {
  return whatIfScenarios.find((s) => s.slug === slug);
}

/* ─────────────────────────── On this day ─────────────────────────── */

export interface DayEntry {
  year: number;
  kind: OnThisDayKind;
  title: string;
  text: string;
  region: Region;
  href?: string;
  reference?: Reference;
}

function buildCalendar(): Map<string, DayEntry[]> {
  const calendar = new Map<string, DayEntry[]>();
  const add = (key: string | undefined, entry: DayEntry) => {
    if (!key) return;
    const list = calendar.get(key) ?? [];
    list.push(entry);
    calendar.set(key, list);
  };

  for (const e of events) {
    add(monthDayKey(e.date), {
      year: eventYear(e),
      kind: e.categories.includes("technology")
        ? "technology"
        : e.categories.includes("science") || e.categories.includes("space") || e.categories.includes("medicine")
          ? "science"
          : e.categories.includes("culture")
            ? "culture"
            : "event",
      title: e.title,
      text: e.summary,
      region: e.region,
      href: `/events/${e.slug}`,
      reference: e.references[0],
    });
  }

  for (const p of people) {
    if (p.birthDate) {
      add(monthDayKey(p.birthDate), {
        year: parseDate(p.birthDate).year,
        kind: "birth",
        title: `${p.name} is born`,
        text: p.summary,
        region: p.region,
        href: `/people/${p.slug}`,
        reference: p.references[0],
      });
    }
    if (p.deathDate) {
      add(monthDayKey(p.deathDate), {
        year: parseDate(p.deathDate).year,
        kind: "death",
        title: `${p.name} dies`,
        text: `${p.epithet}. ${p.lifespan}.`,
        region: p.region,
        href: `/people/${p.slug}`,
        reference: p.references[0],
      });
    }
  }

  for (const entry of onThisDayEntries) {
    add(entry.date, {
      year: entry.year,
      kind: entry.kind,
      title: entry.title,
      text: entry.text,
      region: entry.region,
      href: entry.event
        ? eventMap.has(entry.event)
          ? `/events/${entry.event}`
          : undefined
        : entry.person && personMap.has(entry.person)
          ? `/people/${entry.person}`
          : undefined,
      reference: entry.reference,
    });
  }

  for (const list of calendar.values()) list.sort((a, b) => a.year - b.year);
  return calendar;
}

export const calendar = buildCalendar();

export function entriesForDay(key: string): DayEntry[] {
  return calendar.get(key) ?? [];
}

/* ───────────────────────────── Images ───────────────────────────── */

const images = imageIndex as unknown as Record<string, ArchiveImage & { file?: string }>;

/**
 * Looks up an archive image by key, e.g. "event:apollo-11-moon-landing",
 * "decade:1960s", "person:fela-kuti", "tech:eniac". Returns undefined when no
 * licensed image is held; pages must render well without one.
 */
export function getImage(key: string): ArchiveImage | undefined {
  return images[key];
}

export function allImages(): { key: string; image: ArchiveImage }[] {
  return Object.entries(images).map(([key, image]) => ({ key, image }));
}

/* ───────────────────────────── Search ───────────────────────────── */

export interface SearchRecord {
  type: "Event" | "Decade" | "Person" | "Technology" | "What If?" | "Era";
  title: string;
  text: string;
  href: string;
  meta: string;
}

export function buildSearchIndex(): SearchRecord[] {
  return [
    ...events.map((e) => ({
      type: "Event" as const,
      title: e.title,
      text: e.summary,
      href: `/events/${e.slug}`,
      meta: `${formatDate(e.date)} · ${e.location}`,
    })),
    ...decades.map((d) => ({
      type: "Decade" as const,
      title: `The ${d.slug}: ${d.title}`,
      text: d.tagline,
      href: `/decades/${d.slug}`,
      meta: `${d.startYear}–${d.startYear + 9}`,
    })),
    ...people.map((p) => ({
      type: "Person" as const,
      title: p.name,
      text: p.summary,
      href: `/people/${p.slug}`,
      meta: `${p.lifespan} · ${p.country}`,
    })),
    ...techCategories.flatMap((c) =>
      c.items.map((i) => ({
        type: "Technology" as const,
        title: i.name,
        text: i.summary,
        href: `/technology/${c.slug}#${i.id}`,
        meta: `${i.year} · ${c.name}`,
      })),
    ),
    ...whatIfScenarios.map((s) => ({
      type: "What If?" as const,
      title: s.title,
      text: s.summary,
      href: `/what-if/${s.slug}`,
      meta: "Alternate history",
    })),
    ...eras.map((e) => ({
      type: "Era" as const,
      title: e.name,
      text: e.tagline,
      href: `/eras/${e.slug}`,
      meta: e.range,
    })),
  ];
}
