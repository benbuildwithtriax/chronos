/**
 * Side-by-side comparison of two years, two decades or two centuries.
 *
 * A profile is the same shape for all three, so one component can set any
 * pair next to each other section by section. Nothing here is new history:
 * every line is drawn from an entry that already exists in the archive.
 *
 * Centuries follow the archive's own convention, the one its eras and decades
 * use: the 20th century is 1900–1999. Before 1900 the archive has no
 * year-by-year record, so earlier centuries are assembled from the era surveys
 * and the Africa gallery and say so.
 */
import { civilizationSites } from "@/content/places";
import {
  allTechItems,
  availableYears,
  civilizations,
  decadeSections,
  decades,
  eras,
  eventYear,
  events,
  eventsInDecade,
  eventsInYear,
  getDecade,
  getImage,
  getYear,
  isLandmark,
  lifeFeatures,
  people,
  peopleInDecade,
} from "./content";
import { formatDate } from "./dates";
import { decadeTheme } from "./decade-themes";
import { site } from "./site";
import type { ArchiveImage } from "./types";

export type CompareKind = "years" | "decades" | "centuries";
export const compareKinds: CompareKind[] = ["years", "decades", "centuries"];

export interface CompareLine {
  when?: string;
  title?: string;
  text?: string;
  href?: string;
}

export interface CompareSection {
  key: string;
  label: string;
  /** Short linked names shown as a run, not as a list of paragraphs. */
  compact?: boolean;
  lines: CompareLine[];
}

export interface CompareProfile {
  kind: CompareKind;
  id: string;
  /** "1960", "1960s", "19th century". */
  label: string;
  /** First and last year covered; negative years are BCE. */
  span: [number, number];
  title?: string;
  tagline?: string;
  /** The full page for this period, when one exists. */
  href?: string;
  hrefLabel?: string;
  accent?: string;
  image?: ArchiveImage;
  /** What the image shows, when it stands for something narrower than the period. */
  imageNote?: string;
  stats: { label: string; value: number }[];
  sections: CompareSection[];
  /** A caution about how complete this profile is. */
  note?: string;
}

export interface CompareOption {
  id: string;
  label: string;
  group?: string;
}

/* ───────────────────────────── Years ───────────────────────────── */

const yearSections = [
  { key: "world", label: "World" },
  { key: "africa", label: "Africa" },
  { key: "nigeria", label: "Nigeria" },
  { key: "technology", label: "Technology & science" },
  { key: "music", label: "Music" },
  { key: "entertainment", label: "Film, television, sport & books" },
  { key: "born", label: "Born this year" },
] as const;

function yearProfile(year: number): CompareProfile | undefined {
  const entry = getYear(year);
  if (!entry) return undefined;
  const decadeSlug = `${Math.floor(year / 10) * 10}s`;
  const inYear = eventsInYear(year);
  const tech = allTechItems().filter((t) => t.item.year === year);
  const pictured = inYear.find((e) => getImage(`event:${e.slug}`));

  const sections: CompareSection[] = yearSections.map((s) => ({
    key: s.key,
    label: s.label,
    lines: entry[s.key].map((text) => ({ text })),
  }));
  sections.push({
    key: "accounts",
    label: "Full accounts in the archive",
    lines: inYear.map((e) => ({ when: formatDate(e.date), title: e.title, text: e.summary, href: `/events/${e.slug}` })),
  });
  sections.push({
    key: "exhibits",
    label: "Technology exhibits",
    lines: tech.map((t) => ({
      title: t.item.name,
      text: t.item.summary,
      href: `/technology/${t.category.slug}#${t.item.id}`,
    })),
  });

  return {
    kind: "years",
    id: String(year),
    label: String(year),
    span: [year, year],
    title: getDecade(decadeSlug)?.title,
    tagline: `A year of the ${decadeSlug}`,
    href: `/time-machine/${year}`,
    hrefLabel: `The world in ${year}`,
    accent: decadeTheme(decadeSlug).accent,
    image: pictured ? getImage(`event:${pictured.slug}`) : undefined,
    imageNote: pictured?.title,
    stats: [
      { label: "full accounts", value: inYear.length },
      { label: "technology exhibits", value: tech.length },
    ],
    sections,
  };
}

/* ───────────────────────────── Decades ───────────────────────────── */

function decadeProfile(slug: string): CompareProfile | undefined {
  const decade = getDecade(slug);
  if (!decade) return undefined;
  const last = Math.min(decade.startYear + 9, site.lastYear);
  const tech = allTechItems().filter((t) => t.item.year >= decade.startYear && t.item.year <= last);

  const sections: CompareSection[] = decadeSections.map((s) => ({
    key: s.key,
    label: s.label,
    lines: decade[s.key].map((item) => ({
      when: item.when,
      title: item.title,
      text: item.text,
      href: item.event ? `/events/${item.event}` : item.person ? `/people/${item.person}` : undefined,
    })),
  }));
  sections.push({
    key: "people",
    label: "People of the decade",
    lines: decade.people.map((p) => ({
      when: p.role,
      title: p.name,
      text: p.text,
      href: p.person ? `/people/${p.person}` : undefined,
    })),
  });

  return {
    kind: "decades",
    id: slug,
    label: slug,
    span: [decade.startYear, last],
    title: decade.title,
    tagline: decade.tagline,
    href: `/decades/${slug}`,
    hrefLabel: `Enter the ${slug}`,
    accent: decadeTheme(slug).accent,
    image: getImage(`decade:${slug}`),
    stats: [
      { label: "full accounts", value: eventsInDecade(slug).length },
      { label: "people profiled", value: peopleInDecade(slug).length },
      { label: "technology exhibits", value: tech.length },
    ],
    sections,
  };
}

/* ───────────────────────────── Centuries ───────────────────────────── */

/**
 * Reads the archive's written dates ("c. 2560 BCE", "1347–1351",
 * "c. 100 BCE – 550 CE", "2000 – present") as a span of years. Returns
 * undefined for anything it does not recognise; the content check fails then.
 */
export function parseSpan(written: string): [number, number] | undefined {
  const parts = written
    .replace(/c\.\s*/g, "")
    .trim()
    .split(/\s*–\s*/);
  if (parts.length < 1 || parts.length > 2) return undefined;
  const read = parts.map((p) => {
    if (p.toLowerCase() === "present") return { n: site.lastYear, era: "CE" as string | undefined };
    const m = p.match(/^(\d+)(?:\s*(BCE|CE))?$/);
    return m ? { n: Number(m[1]), era: m[2] as string | undefined } : undefined;
  });
  if (read.some((r) => !r)) return undefined;
  const last = read[read.length - 1]!;
  const years = read.map((r) => ((r!.era ?? last.era) === "BCE" ? -r!.n : r!.n));
  const span: [number, number] = [years[0], years[years.length - 1]];
  return span[0] <= span[1] ? span : undefined;
}

/** Century number of a year: 1960 → 20, 1324 → 14, −539 → −6 (the 6th century BCE). */
function centuryOf(year: number): number {
  return year > 0 ? Math.floor(year / 100) + 1 : -(Math.floor((-year - 1) / 100) + 1);
}

function centurySpan(century: number): [number, number] {
  if (century > 0) return [century === 1 ? 1 : (century - 1) * 100, Math.min(century * 100 - 1, site.lastYear)];
  const k = -century;
  return [-(k * 100), -((k - 1) * 100 + 1)];
}

function ordinal(n: number): string {
  const tens = n % 100;
  const suffix = tens >= 11 && tens <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${suffix}`;
}

const centuryId = (century: number) => (century > 0 ? String(century) : `${-century}-bce`);
const centuryLabel = (century: number) =>
  century > 0 ? `${ordinal(century)} century` : `${ordinal(-century)} century BCE`;

function centuryFromId(id: string): number | undefined {
  const m = id.match(/^(\d+)(-bce)?$/);
  if (!m) return undefined;
  const century = m[2] ? -Number(m[1]) : Number(m[1]);
  return centuryList().includes(century) ? century : undefined;
}

/**
 * Does something dated `span` belong in the century `c`? A period that only
 * touches the century at its closing year ("c. 500 BCE – 500 CE" and the
 * 500s) is left to the century before.
 */
function within(span: [number, number], c: [number, number]): boolean {
  if (span[0] === span[1]) return span[0] >= c[0] && span[0] <= c[1];
  return span[0] <= c[1] && span[1] > c[0];
}

const yearLabel = (y: number) => (y < 0 ? `${-y} BCE` : String(y));

interface Dated<T> {
  span: [number, number];
  value: T;
}

function datedHighlights() {
  return eras.flatMap((era) =>
    era.highlights.flatMap((h): Dated<{ when: string; title: string; text: string; era: string }>[] => {
      const span = parseSpan(h.when);
      return span ? [{ span, value: { when: h.when, title: h.title, text: h.text, era: era.slug } }] : [];
    }),
  );
}

/**
 * Every century the eras cover, from the first era's opening to the present.
 * Each has at least its era and, from the 31st century BCE on, the Africa gallery.
 */
let centuriesCache: number[] | undefined;
function centuryList(): number[] {
  if (centuriesCache) return centuriesCache;
  const starts = eras.flatMap((e) => parseSpan(e.range)?.[0] ?? []);
  const list: number[] = [];
  for (let c = centuryOf(Math.min(...starts)); c <= centuryOf(site.lastYear); c += c === -1 ? 2 : 1) list.push(c);
  centuriesCache = list;
  return list;
}

function centuryProfile(id: string): CompareProfile | undefined {
  const century = centuryFromId(id);
  if (century === undefined) return undefined;
  const span = centurySpan(century);
  const inSpan = (y: number) => y >= span[0] && y <= span[1];

  const era = eras.filter((e) => {
    const s = parseSpan(e.range);
    return s && within(s, span);
  });
  const highlights = datedHighlights()
    .filter((h) => within(h.span, span))
    .sort((a, b) => a.span[0] - b.span[0]);
  const states = civilizations.filter((c) => {
    const s = civilizationSites[c.slug];
    return s && within([s.from, s.to], span);
  });
  const inCentury = events.filter((e) => inSpan(eventYear(e)));
  const centuryDecades = decades.filter((d) => inSpan(d.startYear));
  const tech = allTechItems().filter((t) => inSpan(t.item.year));
  const firstPerGallery = [...new Map([...tech].sort((a, b) => b.item.year - a.item.year).map((t) => [t.category.slug, t])).values()].sort(
    (a, b) => a.item.year - b.item.year,
  );
  const born = people.filter((p) => p.birthDate && inSpan(Number(p.birthDate.slice(0, 4))));
  const life = lifeFeatures.filter((l) => inSpan(l.year));
  const pictured = era.find((e) => getImage(`era:${e.slug}`));

  const sections: CompareSection[] = [
    {
      key: "era",
      label: "The era it belongs to",
      lines: era.map((e) => ({ when: e.range, title: e.name, text: e.tagline, href: `/eras/${e.slug}` })),
    },
    {
      key: "world",
      label: "Around the world",
      lines: highlights.map((h) => ({ when: h.value.when, title: h.value.title, text: h.value.text, href: `/eras/${h.value.era}` })),
    },
    {
      key: "africa",
      label: "States and societies in the Africa gallery",
      lines: states.map((c) => ({ when: c.period, title: c.name, text: c.summary, href: `/africa/${c.slug}` })),
    },
    {
      key: "accounts",
      label: "Turning points with full accounts",
      lines: inCentury
        .filter((e) => isLandmark(e.slug))
        .map((e) => ({ when: formatDate(e.date), title: e.title, href: `/events/${e.slug}` })),
    },
    {
      key: "decades",
      label: "Decade by decade",
      lines: centuryDecades.map((d) => ({ when: d.slug, title: d.title, href: `/decades/${d.slug}` })),
    },
    {
      key: "exhibits",
      label: "Technology: the first exhibit in each gallery",
      lines: firstPerGallery.map((t) => ({
        when: String(t.item.year),
        title: t.item.name,
        text: t.category.name,
        href: `/technology/${t.category.slug}#${t.item.id}`,
      })),
    },
    {
      key: "born",
      label: "People born in this century",
      compact: true,
      lines: born.map((p) => ({ title: p.name, href: `/people/${p.slug}` })),
    },
    {
      key: "life",
      label: "Everyday life",
      compact: true,
      lines: life.map((l) => ({ title: l.title, href: `/everyday-life/${l.slug}` })),
    },
  ];

  return {
    kind: "centuries",
    id,
    label: centuryLabel(century),
    span,
    title: `${yearLabel(span[0])} – ${span[1] === site.lastYear ? "present" : yearLabel(span[1])}`,
    tagline: era.map((e) => e.name).join(" and "),
    href: era.length === 1 ? `/eras/${era[0].slug}` : undefined,
    hrefLabel: era.length === 1 ? era[0].name : undefined,
    image: pictured ? getImage(`era:${pictured.slug}`) : undefined,
    imageNote: pictured?.name,
    stats: [
      { label: "moments in the era surveys", value: highlights.length },
      { label: "entries in the Africa gallery", value: states.length },
      { label: "full accounts", value: inCentury.length },
      { label: "people born", value: born.length },
    ],
    sections,
    note:
      span[0] < site.firstYear
        ? `The archive’s year-by-year record begins in ${site.firstYear}. This century is drawn from the era surveys and the Africa gallery, so it shows less. That is a limit of the archive, not of the century.`
        : undefined,
  };
}

/* ───────────────────────────── Public API ───────────────────────────── */

export function compareOptions(kind: CompareKind): CompareOption[] {
  if (kind === "years") return availableYears.map((y) => ({ id: String(y), label: String(y), group: `${Math.floor(y / 10) * 10}s` }));
  if (kind === "decades") return decades.map((d) => ({ id: d.slug, label: `${d.slug} · ${d.title}` }));
  return centuryList().map((c) => {
    const [from, to] = centurySpan(c);
    return {
      id: centuryId(c),
      label: `${centuryLabel(c)} · ${yearLabel(from)}–${to === site.lastYear ? "present" : yearLabel(to)}`,
      group: c < 0 ? "Before the common era" : "Common era",
    };
  });
}

export function compareProfile(kind: CompareKind, id: string): CompareProfile | undefined {
  if (kind === "years") return /^\d{4}$/.test(id) ? yearProfile(Number(id)) : undefined;
  if (kind === "decades") return decadeProfile(id);
  return centuryProfile(id);
}

/** Every profile the site can serve, for static generation and the content check. */
export function allCompareParams(): { kind: CompareKind; id: string }[] {
  return compareKinds.flatMap((kind) => compareOptions(kind).map((o) => ({ kind, id: o.id })));
}
