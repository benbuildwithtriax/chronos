/* eslint-disable @typescript-eslint/no-explicit-any */
// Content integrity check: every cross-link must resolve. (Early years may honestly have no Nigeria entry.) Run: npx tsx scripts/check-content.ts
import {
  events, getEvent, getPerson, decades, getDecade, people, techCategories,
  whatIfScenarios, eras, getYear, calendar,
} from "../src/lib/content";
import { site } from "../src/lib/site";

const problems: string[] = [];
const bad = (m: string) => problems.push(m);
const seen = new Set<string>();
for (const e of events) {
  if (seen.has(e.slug)) bad(`duplicate event ${e.slug}`);
  seen.add(e.slug);
  for (const r of e.related) if (!getEvent(r)) bad(`event ${e.slug}: related ${r}`);
  for (const p of e.people ?? []) if (!getPerson(p)) bad(`event ${e.slug}: person ${p}`);
  if (e.references.length === 0) bad(`event ${e.slug}: no references`);
}
for (const p of people) {
  for (const ev of (p as any).events ?? []) if (!getEvent(ev)) bad(`person ${p.slug}: event ${ev}`);
  if (!(p as any).references?.length) bad(`person ${p.slug}: no references`);
}
for (const d of decades) {
  for (const key of ["world","africa","nigeria","technology","music","fashion","politicsEconomics","everydayLife"] as const) {
    for (const it of (d as any)[key] ?? []) {
      if (it.event && !getEvent(it.event)) bad(`decade ${d.slug}.${key}: event ${it.event}`);
      if (it.person && !getPerson(it.person)) bad(`decade ${d.slug}.${key}: person ${it.person}`);
    }
  }
  for (const p of (d as any).people ?? []) {
    const s = typeof p === "string" ? p : p.person ?? p.slug;
    if (s && !getPerson(s)) bad(`decade ${d.slug}.people: ${s}`);
  }
  if (!d.references?.length) bad(`decade ${d.slug}: no references`);
}
for (const c of techCategories) {
  const ids = new Set<string>();
  for (const it of c.items) {
    if (ids.has(it.id)) bad(`tech dup ${it.id}`); ids.add(it.id);
    for (const f of c.specFields) if (!(f in it.specs)) bad(`tech ${it.id}: missing spec "${f}"`);
    for (const k of Object.keys(it.specs)) if (!c.specFields.includes(k)) bad(`tech ${it.id}: extra spec "${k}"`);
    if (!it.references.length) bad(`tech ${it.id}: no references`);
  }
}
for (const w of whatIfScenarios as any[]) {
  for (const k of Object.keys(w)) {
    const v = w[k];
    if (Array.isArray(v) && /related|events/i.test(k)) for (const s of v) if (typeof s === "string" && !getEvent(s)) bad(`what-if ${w.slug}.${k}: ${s}`);
  }
}
for (const e of eras as any[]) {
  for (const s of e.decades ?? []) if (!getDecade(s)) bad(`era ${e.slug}: decade ${s}`);
  for (const h of e.highlights ?? []) { if (h.event && !getEvent(h.event)) bad(`era ${e.slug}: event ${h.event}`); if (h.person && !getPerson(h.person)) bad(`era ${e.slug}: person ${h.person}`); }
}
for (let y = site.firstYear; y <= site.lastYear; y++) {
  const ye: any = getYear(y);
  if (!ye) { bad(`year ${y} missing`); continue; }
  for (const k of ["world","africa","music","technology","entertainment"]) if (!ye[k] || (Array.isArray(ye[k]) && !ye[k].length)) bad(`year ${y}: empty ${k}`);
}
let days = 0, entries = 0;
for (const [k, v] of calendar) { days++; entries += v.length; for (const en of v as any[]) { if (en.event && !getEvent(en.event)) bad(`day ${k}: event ${en.event}`); if (en.person && !getPerson(en.person)) bad(`day ${k}: person ${en.person}`); } }
console.log(`events ${events.length}, people ${people.length}, decades ${decades.length}, tech ${techCategories.reduce((n,c)=>n+c.items.length,0)}, what-if ${whatIfScenarios.length}, eras ${eras.length}, calendar days ${days} / entries ${entries}`);
// Journeys, African histories and everyday-life features
import { civilizations, journeys, lifeFeatures, resolveStep } from "../src/lib/content";
import { journeys as rawJourneys } from "../src/content/journeys";
for (const j of rawJourneys) {
  if (j.steps.length < 4) bad(`journey ${j.slug}: fewer than four steps`);
  for (const st of j.steps) { if (!resolveStep(st)) bad(`journey ${j.slug}: ${st.kind} ${st.ref} does not resolve`); if (!st.link.trim()) bad(`journey ${j.slug}: ${st.ref} has no stated link`); }
}
for (const c of civilizations) {
  if (!c.references.length) bad(`civilization ${c.slug}: no references`);
  for (const r of c.relatedEvents) if (!getEvent(r)) bad(`civilization ${c.slug}: event ${r}`);
}
for (const f of lifeFeatures) {
  if (!f.references.length) bad(`life ${f.slug}: no references`);
  if (!f.sections.some((x) => x.certainty === "established")) bad(`life ${f.slug}: no established section`);
  for (const r of f.relatedEvents) if (!getEvent(r)) bad(`life ${f.slug}: event ${r}`);
}
console.log(`journeys ${journeys.length}, civilizations ${civilizations.length}, everyday-life ${lifeFeatures.length}`);
// Atlas: every event is either placed or listed as unplaceable, never both, and every coordinate is on the globe.
import { civilizationSites, eventPlaces, unplacedEvents } from "../src/content/places";
import { buildGraph } from "../src/lib/connections";
const onGlobe = (p: { lat: number; lon: number }) => Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180;
for (const e of events) {
  const placed = e.slug in eventPlaces, unplaced = e.slug in unplacedEvents;
  if (placed === unplaced) bad(`atlas: event ${e.slug} must be ${placed ? "either placed or unplaced, not both" : "placed or listed in unplacedEvents"}`);
}
for (const [slug, p] of Object.entries(eventPlaces)) { if (!getEvent(slug)) bad(`atlas: place for unknown event ${slug}`); if (!onGlobe(p)) bad(`atlas: ${slug} coordinates off the globe`); }
for (const slug of Object.keys(unplacedEvents)) if (!getEvent(slug)) bad(`atlas: unplaced unknown event ${slug}`);
for (const c of civilizations) {
  const s = civilizationSites[c.slug];
  if (!s) { bad(`atlas: no sites entry for civilization ${c.slug}`); continue; }
  if (s.from >= s.to) bad(`atlas: ${c.slug} span runs backwards`);
  for (const site of s.sites) if (!onGlobe(site)) bad(`atlas: ${c.slug} site ${site.name} off the globe`);
}
for (const slug of Object.keys(civilizationSites)) if (!civilizations.some((c) => c.slug === slug)) bad(`atlas: sites for unknown civilization ${slug}`);
const graph = buildGraph();
const ids = new Set(graph.nodes.map((n) => n.id));
for (const e of graph.edges) if (!ids.has(e.a) || !ids.has(e.b) || !e.reasons.length) bad(`connections: bad edge ${e.a} – ${e.b}`);
console.log(`atlas: ${Object.keys(eventPlaces).length} events placed, ${Object.keys(unplacedEvents).length} listed beside the map; connections: ${graph.nodes.length} entries, ${graph.edges.length} links`);
// Compare: every written date in the era surveys must be readable as years, and every offered period must have a profile.
import { allCompareParams, compareProfile, parseSpan } from "../src/lib/compare";
for (const era of eras) {
  if (!parseSpan(era.range)) bad(`compare: cannot read the range of era ${era.slug}: "${era.range}"`);
  for (const h of era.highlights) if (!parseSpan(h.when)) bad(`compare: cannot read the date "${h.when}" (${era.slug}: ${h.title})`);
}
const compared = allCompareParams();
for (const p of compared) {
  const profile = compareProfile(p.kind, p.id);
  if (!profile) bad(`compare: no profile for ${p.kind}/${p.id}`);
  else if (!profile.sections.some((x) => x.lines.length)) bad(`compare: ${p.kind}/${p.id} is empty`);
}
console.log(`compare: ${compared.length} periods`);
console.log(problems.length ? problems.join("\n") : "No integrity problems.");
process.exit(problems.length ? 1 : 0);
