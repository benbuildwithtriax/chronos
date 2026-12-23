/**
 * The connections graph: every link the archive's editors have already made,
 * gathered into one network. Nothing is inferred. An edge exists only because
 * an article lists another as related, names a person, sits beside another
 * stop on a curated journey, or is tied to a gallery, and each edge carries
 * that reason so the interface can state it.
 */
import { allTechItems, civilizations, events, eventYear, journeys, lifeFeatures, people, techCategories } from "./content";
import { formatDateRange, parseDate } from "./dates";

export type NodeKind = "event" | "person" | "civilization" | "life" | "exhibit" | "gallery";

export interface GraphNode {
  /** "<kind>:<slug>" */
  id: string;
  kind: NodeKind;
  title: string;
  /** Display date or period. */
  when: string;
  /** Year used to order nodes; undefined for galleries, which span decades. */
  year?: number;
  href: string;
  summary: string;
}

export interface GraphEdge {
  a: string;
  b: string;
  /** Why the two are connected, in the archive's own terms. */
  reasons: string[];
}

export interface ConnectionGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const kindLabel: Record<NodeKind, string> = {
  event: "Event",
  person: "Person",
  civilization: "Africa through time",
  life: "Everyday life",
  exhibit: "Technology exhibit",
  gallery: "Technology gallery",
};

export function buildGraph(): ConnectionGraph {
  const nodes = new Map<string, GraphNode>();
  const edges = new Map<string, GraphEdge>();

  const link = (a: string, b: string, reason: string) => {
    if (a === b || !nodes.has(a) || !nodes.has(b)) return;
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    const edge = edges.get(key) ?? { a: a < b ? a : b, b: a < b ? b : a, reasons: [] };
    if (!edge.reasons.includes(reason)) edge.reasons.push(reason);
    edges.set(key, edge);
  };

  for (const e of events)
    nodes.set(`event:${e.slug}`, { id: `event:${e.slug}`, kind: "event", title: e.title, when: formatDateRange(e.date, e.endDate), year: eventYear(e), href: `/events/${e.slug}`, summary: e.summary });
  for (const p of people)
    nodes.set(`person:${p.slug}`, {
      id: `person:${p.slug}`,
      kind: "person",
      title: p.name,
      when: p.lifespan,
      year: p.birthDate ? parseDate(p.birthDate).year : undefined,
      href: `/people/${p.slug}`,
      summary: p.epithet,
    });
  for (const c of civilizations)
    nodes.set(`civilization:${c.slug}`, { id: `civilization:${c.slug}`, kind: "civilization", title: c.name, when: c.period, year: c.startYear, href: `/africa/${c.slug}`, summary: c.summary });
  for (const f of lifeFeatures)
    nodes.set(`life:${f.slug}`, { id: `life:${f.slug}`, kind: "life", title: f.title, when: `${f.place} · ${f.period}`, year: f.year, href: `/everyday-life/${f.slug}`, summary: f.summary });
  for (const c of techCategories)
    nodes.set(`gallery:${c.slug}`, {
      id: `gallery:${c.slug}`,
      kind: "gallery",
      title: `${c.name}: the gallery`,
      when: `${c.items[0].year}–${c.items[c.items.length - 1].year}`,
      href: `/technology/${c.slug}`,
      summary: c.tagline,
    });

  // Exhibits join the graph only where a journey passes through them.
  const exhibits = new Map(allTechItems().map((t) => [t.item.id, t]));
  for (const j of journeys)
    for (const s of j.stops) {
      if (s.step.kind !== "tech") continue;
      const found = exhibits.get(s.step.ref);
      if (!found) continue;
      const id = `exhibit:${found.item.id}`;
      nodes.set(id, { id, kind: "exhibit", title: found.item.name, when: String(found.item.year), year: found.item.year, href: s.href, summary: found.item.summary });
      link(id, `gallery:${found.category.slug}`, `An exhibit in the ${found.category.name} gallery`);
    }

  for (const e of events) {
    const id = `event:${e.slug}`;
    for (const r of e.related) link(id, `event:${r}`, "Listed as related in the archive");
    for (const p of e.people ?? []) link(id, `person:${p}`, "A person in this event");
    if (e.techCategory) link(id, `gallery:${e.techCategory}`, "Part of this technology’s story");
  }
  for (const p of people) for (const e of p.events) link(`person:${p.slug}`, `event:${e}`, "A person in this event");
  for (const c of civilizations) for (const e of c.relatedEvents) link(`civilization:${c.slug}`, `event:${e}`, "Linked from the Africa gallery");
  for (const f of lifeFeatures) for (const e of f.relatedEvents) link(`life:${f.slug}`, `event:${e}`, "Everyday life around this event");

  const stepId = (kind: string, ref: string) => `${kind === "tech" ? "exhibit" : kind}:${ref}`;
  for (const j of journeys)
    for (let i = 1; i < j.stops.length; i++) {
      const previous = j.stops[i - 1].step;
      const current = j.stops[i].step;
      link(stepId(previous.kind, previous.ref), stepId(current.kind, current.ref), `${j.title}: ${current.link}`);
    }

  // Leave out anything nothing points to: it has no connections to explore.
  const linked = new Set([...edges.values()].flatMap((e) => [e.a, e.b]));
  return { nodes: [...nodes.values()].filter((n) => linked.has(n.id)), edges: [...edges.values()] };
}
