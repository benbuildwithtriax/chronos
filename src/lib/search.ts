/**
 * Search over the CHRONOS archive.
 *
 * This is retrieval, not generation: every result is an existing record, and
 * the "answer" cards only quote lines that are already in the archive, with a
 * link to where they come from. Nothing here writes history.
 */
import type { SearchRecord, SearchType } from "./content";

export const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s-]/g, " ");

/** Words that carry no search meaning in a natural-language question. */
const STOP = new Set(
  "a an and are as at be been by did do does for from had has have how i in into is it its me most my of on or our that the their them there these they this those to was were what when where which who whom whose why will with would you your happened happening happen going about tell show find during while existed exist some any all".split(
    " ",
  ),
);

/** Different words visitors use for the same idea, mapped onto words the archive uses. */
const SYNONYMS: Record<string, string[]> = {
  computers: ["computer"],
  phones: ["phone", "mobile"],
  phone: ["phone", "mobile"],
  cellphone: ["mobile", "phone"],
  ai: ["artificial", "intelligence"],
  web: ["web", "internet"],
  online: ["internet"],
  evolve: ["evolution"],
  evolved: ["evolution"],
  developed: ["development", "evolution"],
  invented: ["invention"],
  leaders: ["leader", "politics"],
  influential: ["leader"],
  presidents: ["president"],
  wars: ["war", "conflict"],
  war: ["war", "conflict"],
  disease: ["medicine", "disease"],
  diseases: ["medicine", "disease"],
  health: ["medicine"],
  vaccines: ["vaccine"],
  songs: ["music"],
  films: ["film"],
  movies: ["film"],
  clothes: ["fashion"],
  wore: ["fashion"],
  ate: ["food"],
  eat: ["food"],
  lived: ["life", "everyday"],
  nigerian: ["nigeria"],
  african: ["africa"],
  technologies: ["technology"],
  tech: ["technology"],
  kingdoms: ["kingdom"],
  empires: ["empire"],
  moon: ["moon", "apollo"],
  independence: ["independence", "independent"],
};

function stem(word: string) {
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && word.endsWith("es")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

export interface ParsedQuery {
  raw: string;
  /** Meaningful terms; each is a list of alternatives. */
  terms: string[][];
  /** A single year named in the query, within the archive's range. */
  year?: number;
  /** A decade named in the query, e.g. 1960 for "the 1960s". */
  decade?: number;
  /** "…when I was born": the visitor's own year is needed. */
  wantsBirthYear: boolean;
  /** "what was happening in X when Y": the two halves. */
  when?: { subject: string; anchor: string };
}

export function parseQuery(raw: string, minYear: number, maxYear: number): ParsedQuery {
  const text = normalise(raw).replace(/\s+/g, " ").trim();
  const parsed: ParsedQuery = { raw, terms: [], wantsBirthYear: /\b(i was born|my birth|year i was born|when i was born)\b/.test(text) };

  const decade = text.match(/\b(19\d0|20[0-2]0)s\b/);
  if (decade) parsed.decade = Number(decade[1]);
  const year = text.match(/\b(19\d\d|20\d\d)\b(?!s)/);
  if (year && Number(year[1]) >= minYear && Number(year[1]) <= maxYear) parsed.year = Number(year[1]);

  const split = text.match(/^(.*?)\bwhen\b(.+)$/);
  if (split && !parsed.wantsBirthYear && split[2].trim().split(" ").length >= 2) {
    parsed.when = { subject: split[1].trim(), anchor: split[2].trim() };
  }

  parsed.terms = termsOf(text);
  return parsed;
}

function termsOf(text: string): string[][] {
  return text
    .split(" ")
    .filter((w) => w && !STOP.has(w) && !/^(19|20)\d\ds?$/.test(w))
    .map((w) => [...new Set([w, stem(w), ...(SYNONYMS[w] ?? [])])]);
}

interface Prepared {
  record: SearchRecord;
  title: string[];
  keywords: string[];
  body: string[];
}

export function prepare(index: SearchRecord[]): Prepared[] {
  const words = (s: string) => normalise(s).split(/\s+/).filter(Boolean);
  return index.map((record) => ({
    record,
    title: words(record.title),
    keywords: words(`${record.keywords} ${record.meta} ${record.type}`),
    body: words(record.text),
  }));
}

const hits = (words: string[], alternatives: string[]) =>
  alternatives.some((alt) => words.some((w) => w === alt || (alt.length >= 4 && w.startsWith(alt)) || (w.length >= 5 && alt.startsWith(w))));

function score(p: Prepared, terms: string[][]): number {
  if (!terms.length) return 0;
  let total = 0;
  let matched = 0;
  for (const alternatives of terms) {
    if (hits(p.title, alternatives)) {
      total += 6;
      matched++;
    } else if (hits(p.keywords, alternatives)) {
      total += 3;
      matched++;
    } else if (hits(p.body, alternatives)) {
      total += 1.5;
      matched++;
    }
  }
  // A natural-language question rarely matches every word; require most of them.
  const needed = terms.length <= 2 ? terms.length : Math.ceil(terms.length * 0.6);
  if (matched < needed) return 0;
  return total * (matched / terms.length);
}

export interface SearchFilters {
  type?: SearchType | "All";
  decade?: number;
}

export interface SearchOutcome {
  results: SearchRecord[];
  /** Number of results per type before the type filter, for the filter chips. */
  counts: Partial<Record<SearchType, number>>;
  /** Cards built from archive lines that directly address the question. */
  answers: Answer[];
}

export interface Answer {
  kind: "year" | "when" | "birth";
  heading: string;
  /** Lines quoted from the archive. */
  lines: { label: string; text: string }[];
  links: { label: string; href: string }[];
  note: string;
}

const inDecade = (r: SearchRecord, decade?: number) => decade === undefined || (r.year !== undefined && r.year >= decade && r.year <= decade + 9);

export function search(prepared: Prepared[], query: ParsedQuery, filters: SearchFilters = {}): SearchOutcome {
  const decade = filters.decade ?? query.decade;
  const answers: Answer[] = [];
  const yearRecord = (y: number) => prepared.find((p) => p.record.type === "Year" && p.record.year === y)?.record;

  // "What was happening in Nigeria when the Berlin Wall fell?"
  if (query.when) {
    const anchorTerms = termsOf(query.when.anchor);
    const anchor = prepared
      .filter((p) => p.record.type === "Event")
      .map((p) => ({ p, s: score(p, anchorTerms) }))
      .sort((a, b) => b.s - a.s)[0];
    if (anchor && anchor.s >= 6 && anchor.p.record.year) {
      const y = anchor.p.record.year;
      const yr = yearRecord(y);
      const subject = query.when.subject;
      const wantsNigeria = /nigeria/.test(subject);
      const wantsAfrica = /africa/.test(subject);
      const lines: Answer["lines"] = [];
      if (yr) {
        if (wantsNigeria) (yr.nigeria ?? []).forEach((text) => lines.push({ label: `Nigeria, ${y}`, text }));
        if (wantsAfrica) (yr.africa ?? []).forEach((text) => lines.push({ label: `Africa, ${y}`, text }));
        if (!wantsNigeria && !wantsAfrica) (yr.world ?? []).slice(0, 3).forEach((text) => lines.push({ label: `The world, ${y}`, text }));
      }
      answers.push({
        kind: "when",
        heading: `${anchor.p.record.title}: ${anchor.p.record.meta.split(" · ")[0]}`,
        lines,
        links: [
          { label: anchor.p.record.title, href: anchor.p.record.href },
          ...(yr ? [{ label: `The world in ${y}`, href: yr.href }] : []),
        ],
        note:
          lines.length > 0
            ? `These lines are the archive’s entries for ${y}, the year of the event. They are a selective snapshot, not a complete account.`
            : `The archive has no ${wantsNigeria ? "Nigerian" : wantsAfrica ? "African" : ""} entry for ${y}. Open the year for everything it holds.`,
      });
    }
  }

  if (query.wantsBirthYear && !query.year) {
    answers.push({
      kind: "birth",
      heading: "That depends on the year",
      lines: [],
      links: [{ label: "Open the Personal Time Machine", href: "/time-machine" }],
      note: "CHRONOS does not know or store your birth year. Enter it in the Personal Time Machine to see the technology, events and culture of that year.",
    });
  }

  if (query.year && !answers.some((a) => a.kind === "when")) {
    const yr = yearRecord(query.year);
    if (yr) {
      answers.push({
        kind: "year",
        heading: `The world in ${query.year}`,
        lines: [
          ...(yr.world ?? []).slice(0, 2).map((text) => ({ label: "World", text })),
          ...(yr.nigeria ?? []).slice(0, 1).map((text) => ({ label: "Nigeria", text })),
        ],
        links: [{ label: `Explore ${query.year}`, href: yr.href }],
        note: "Quoted from the archive’s year collection.",
      });
    }
  }

  const hasTerms = query.terms.length > 0;
  const scored = prepared
    .map((p) => {
      let s = hasTerms ? score(p, query.terms) : 0;
      if (query.year !== undefined && p.record.year === query.year) s += hasTerms ? 4 : 8;
      else if (!hasTerms && decade !== undefined && inDecade(p.record, decade)) s += p.record.type === "Decade" ? 9 : 2;
      else if (hasTerms && query.decade !== undefined && inDecade(p.record, query.decade)) s *= 1.6;
      // A bare year should not list every other year.
      if (!hasTerms && query.year !== undefined && p.record.year !== query.year) s = 0;
      return { record: p.record, s };
    })
    .filter((x) => x.s > 0 && inDecade(x.record, filters.decade))
    .sort((a, b) => b.s - a.s);

  const counts: SearchOutcome["counts"] = {};
  for (const { record } of scored) counts[record.type] = (counts[record.type] ?? 0) + 1;

  const results = scored
    .filter((x) => !filters.type || filters.type === "All" || x.record.type === filters.type)
    .slice(0, 60)
    .map((x) => x.record);

  return { results, counts, answers };
}
