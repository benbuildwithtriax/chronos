/**
 * CHRONOS content model.
 *
 * All historical content is plain typed data in `src/content`. Pages are
 * generated from it, so adding a decade, event, person or technology means
 * adding data, never restructuring the application.
 */

/** How firmly a statement is supported. Shown to readers as a label. */
export type Certainty =
  | "established" // documented fact, broadly agreed by historians
  | "interpretation" // a historian's reading of causes or significance
  | "disputed" // sources or scholars materially disagree
  | "hypothetical"; // speculation; only used in What If?

export type ReferenceKind =
  | "archive"
  | "museum"
  | "university"
  | "government"
  | "institution" // UN, WHO, NASA, CERN, Nobel Foundation, etc.
  | "journal"
  | "reference" // edited reference works, e.g. Encyclopaedia Britannica
  | "primary"; // a primary-source document

export interface Reference {
  title: string;
  publisher: string;
  url: string;
  kind: ReferenceKind;
}

export type EventCategory =
  | "politics"
  | "technology"
  | "science"
  | "culture"
  | "economics"
  | "conflicts"
  | "space"
  | "medicine"
  | "african-history";

export type Region =
  | "africa"
  | "americas"
  | "asia"
  | "europe"
  | "middle-east"
  | "oceania"
  | "global";

/**
 * ISO-style partial date: "1969", "1969-07" or "1969-07-20".
 * Only give the precision that is actually documented.
 */
export type PartialDate = string;

export interface DisputedPoint {
  /** The point on which accounts differ. */
  claim: string;
  /** A fair summary of the differing accounts or figures. */
  note: string;
}

export interface HistoricalEvent {
  slug: string;
  title: string;
  date: PartialDate;
  endDate?: PartialDate;
  /** City/site and country, e.g. "Lagos, Nigeria". */
  location: string;
  region: Region;
  categories: EventCategory[];
  /** True when the event is part of Nigerian history specifically. */
  nigeria?: boolean;
  /** One or two sentences, used on cards and in meta descriptions (max ~220 chars). */
  summary: string;
  /** Historical background. 1–2 short paragraphs. Established fact. */
  background: string[];
  /** What happened. 1–3 short paragraphs. Established fact. */
  whatHappened: string[];
  /** Why it mattered. 1–2 short paragraphs. Presented as interpretation. */
  whyItMattered: string[];
  /** Long-term consequences. 2–4 short bullet-like sentences. */
  consequences: string[];
  /** Points where the record or scholarship is contested (figures, motives, attribution). */
  disputed?: DisputedPoint[];
  /** Slugs of related events (must exist in the master list). */
  related: string[];
  /** Slugs of related people (must exist in the people master list). */
  people?: string[];
  /** Slug of a related technology category, if any. */
  techCategory?: TechCategorySlug;
  references: Reference[];
}

export interface DecadeItem {
  /** A year or short range, e.g. "1963" or "1967–70". Optional for general trends. */
  when?: string;
  title: string;
  /** One to three sentences. */
  text: string;
  /** Slug of a CHRONOS event page with the full story, if one exists. */
  event?: string;
  /** Slug of a CHRONOS person page, if one exists. */
  person?: string;
}

export interface DecadePerson {
  name: string;
  /** e.g. "Nigerian novelist". */
  role: string;
  /** One or two sentences on why they mattered in this decade. */
  text: string;
  /** Slug of the CHRONOS person page, if one exists. */
  person?: string;
}

export interface Decade {
  /** e.g. "1960s" */
  slug: string;
  startYear: number;
  /** Short evocative title, e.g. "The Decade of Independence". */
  title: string;
  /** One sentence. */
  tagline: string;
  /** Three single-word or two-word themes. */
  themes: [string, string, string];
  /** 2–3 short paragraphs. */
  overview: string[];
  world: DecadeItem[];
  africa: DecadeItem[];
  nigeria: DecadeItem[];
  technology: DecadeItem[];
  /** Music and entertainment (film, TV, radio). */
  music: DecadeItem[];
  /** Fashion and popular culture. */
  fashion: DecadeItem[];
  /** Politics and economics. */
  politicsEconomics: DecadeItem[];
  everydayLife: DecadeItem[];
  people: DecadePerson[];
  references: Reference[];
}

export interface YearEntry {
  year: number;
  /** Major world events. 2–4 items, each one sentence. */
  world: string[];
  /** Nigerian developments (or, before 1914, the territories that became Nigeria). 0–3 items. */
  nigeria: string[];
  /** Wider African developments. 0–2 items. */
  africa: string[];
  /** Popular music: notable releases, artists, movements. 1–3 items. */
  music: string[];
  /** Technology and science. 1–3 items. */
  technology: string[];
  /** Film, television, sport, books. 1–3 items. */
  entertainment: string[];
  /** Notable people born this year: "Name — who they became". 0–3 items. */
  born: string[];
}

export interface Person {
  slug: string;
  name: string;
  /** e.g. "1930–2013" or "born 1977". */
  lifespan: string;
  birthDate?: PartialDate;
  deathDate?: PartialDate;
  /** Country most associated with them. */
  country: string;
  region: Region;
  /** e.g. ["Literature", "Politics"]. */
  fields: string[];
  /** e.g. "Novelist who gave modern African literature its voice". Max ~90 chars. */
  epithet: string;
  /** One or two sentences for cards and meta descriptions. */
  summary: string;
  /** 2–3 short paragraphs. */
  bio: string[];
  /** Decade slugs in which they were most active, e.g. ["1950s","1960s"]. */
  decades: string[];
  /** Slugs of related events from the master list. */
  events: string[];
  references: Reference[];
}

export type TechCategorySlug =
  | "computers"
  | "mobile-phones"
  | "internet"
  | "artificial-intelligence"
  | "gaming"
  | "transportation"
  | "communication";

export interface TechItem {
  /** Unique kebab-case id, e.g. "ibm-pc-5150". */
  id: string;
  name: string;
  year: number;
  /** Company, institution or people responsible. */
  maker: string;
  /** Country of origin. */
  origin: string;
  /** One sentence. */
  summary: string;
  /** 2–3 sentences of historical context. */
  context: string;
  /** Why it changed things. One or two sentences. */
  significance: string;
  /**
   * Values keyed by the category's `specFields`, so any two items in a
   * category can be compared side by side. Use "—" where a field does not
   * apply and "Not documented" where no reliable figure exists.
   */
  specs: Record<string, string>;
  references: Reference[];
}

export interface TechCategory {
  slug: TechCategorySlug;
  name: string;
  tagline: string;
  /** 1–2 short paragraphs. */
  intro: string[];
  /** Ordered labels of the comparable specifications for this category (5–7). */
  specFields: string[];
  /** Chronological. */
  items: TechItem[];
}

export type Plausibility = "likely" | "plausible" | "speculative";

export interface WhatIfStep {
  /** e.g. "1962–1963" or "Within a decade". */
  period: string;
  title: string;
  text: string;
  plausibility: Plausibility;
}

export interface WhatIfScenario {
  slug: string;
  /** Phrased as a question. */
  title: string;
  /** One or two sentences. */
  summary: string;
  /** The single point where this timeline departs from the record. */
  divergence: { date: string; text: string };
  /** What actually happened. Documented history only. 3–5 short paragraphs or points. */
  documented: string[];
  /** The hypothetical timeline. 4–6 steps. */
  timeline: WhatIfStep[];
  /** Forces that would probably have constrained the alternative. 2–4 items. */
  constraints: string[];
  /** Real scholarly debate or documented near-misses that ground the scenario. */
  groundedIn: string[];
  /** Slugs of related real events. */
  related: string[];
  references: Reference[];
}

export interface EraHighlight {
  /** e.g. "c. 2560 BCE" or "1324". */
  when: string;
  title: string;
  text: string;
  region: Region;
}

export interface Era {
  slug: string;
  name: string;
  /** e.g. "c. 3000 BCE – 500 CE" */
  range: string;
  tagline: string;
  overview: string[];
  highlights: EraHighlight[];
  /** A short feature on Africa in this era. */
  africa: { title: string; text: string[] };
  /** Decade slugs that belong to this era, if any. */
  decades: string[];
  references: Reference[];
}

export type OnThisDayKind = "event" | "birth" | "death" | "culture" | "technology" | "science";

export interface OnThisDayEntry {
  /** "MM-DD" */
  date: string;
  year: number;
  kind: OnThisDayKind;
  title: string;
  /** One or two sentences. */
  text: string;
  region: Region;
  /** Slug of a CHRONOS event or person page, if one exists. */
  event?: string;
  person?: string;
  reference: Reference;
}

export interface ArchiveImage {
  /** Local path under /public. */
  src: string;
  width: number;
  height: number;
  /** Descriptive alternative text. */
  alt: string;
  /** Short caption shown beneath the image. */
  caption: string;
  /** Author / creator as recorded by the source archive. */
  credit: string;
  /** e.g. "Public domain", "CC BY-SA 4.0". */
  license: string;
  licenseUrl?: string;
  /** Page of the file at the source archive. */
  sourceUrl: string;
  /** What the image is, shown before the credit: "Map", "Engraving". Photographs omit it. */
  kind?: string;
  /** Title of the work at the source archive. */
  title?: string;
  /** The historical subject the image stands for. */
  subject?: string;
  /** Changes made to the original file. */
  modifications?: string;
  /** Full attribution line: title, creator, licence, source and changes. */
  attribution?: string;
  /** For public-domain works held outside Wikimedia Commons: how that status was established. */
  basis?: string;
}

/** A titled block of prose carrying its own certainty label. */
export interface LabelledSection {
  heading: string;
  certainty: Certainty;
  paragraphs: string[];
}

/** A kingdom, empire or long historical process in African history (the Africa gallery). */
export interface Civilization {
  slug: string;
  name: string;
  /** e.g. "West Africa", "Nile Valley", "Horn of Africa" */
  region: string;
  /** Human-readable dating, e.g. "c. 1235 – c. 1600" */
  period: string;
  /** Approximate start year for ordering; negative for BCE. */
  startYear: number;
  /** Present-day countries the territory touches. */
  modernCountries: string[];
  /** One or two sentences. */
  summary: string;
  keyFacts: { label: string; value: string }[];
  sections: LabelledSection[];
  /** What endured: short statements. */
  legacy: string[];
  /** Slugs of events in the timeline that connect to this entry (may be empty). */
  relatedEvents: string[];
  references: Reference[];
}

export type LifeTheme =
  | "food"
  | "housing"
  | "transport"
  | "fashion"
  | "communication"
  | "education"
  | "entertainment"
  | "work"
  | "family"
  | "technology";

/** An everyday-life feature answering one concrete question about how people lived. */
export interface LifeFeature {
  slug: string;
  /** The question, e.g. "How did people communicate before mobile phones?" */
  question: string;
  title: string;
  place: string;
  /** e.g. "1960" or "1970s" */
  period: string;
  /** Representative year, for ordering and linking to the Time Machine. */
  year: number;
  themes: LifeTheme[];
  summary: string;
  /** "established" for documented facts; "interpretation" for generalised, illustrative description. */
  sections: LabelledSection[];
  relatedEvents: string[];
  references: Reference[];
}

/** One stop on a journey: an existing piece of the archive plus the reason it follows the stop before. */
export interface JourneyStep {
  kind: "event" | "tech" | "civilization" | "life";
  /** Event slug, technology item id, civilization slug or everyday-life slug. */
  ref: string;
  /** One sentence: how this stop connects to the story so far. Documented linkage only. */
  link: string;
}

/** A curated pathway through connected history. Every connection is stated, never implied. */
export interface Journey {
  /** Image key for the page header; defaults to the first stop that has a photograph. */
  heroKey?: string;
  slug: string;
  title: string;
  /** Short label for chips, e.g. "Nigeria". */
  short: string;
  summary: string;
  intro: string[];
  steps: JourneyStep[];
}

/** A point on the Atlas. Decimal degrees; south and west are negative. */
export interface Place {
  name: string;
  lat: number;
  lon: number;
}

/** Where an event is marked on the Atlas. */
export interface EventPlace extends Place {
  /** Set when the marker stands for something wider than the point: a country, a region, several cities. */
  area?: string;
}

/** The sites of an Africa-gallery entry and the span it occupies on the Atlas's time band. */
export interface CivilizationSites {
  /** First and last years shown; negative for BCE. Follows the entry's own dating. */
  from: number;
  to: number;
  sites: (Place & { note?: string })[];
}
