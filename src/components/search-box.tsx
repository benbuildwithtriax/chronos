"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { SearchRecord, SearchType } from "@/lib/content";
import { parseQuery, prepare, search } from "@/lib/search";

const TYPES: SearchType[] = ["Event", "Person", "Technology", "Year", "Decade", "Africa", "Everyday life", "Journey", "What If?", "Era"];
const TYPE_LABEL: Record<SearchType, string> = {
  Event: "Events",
  Person: "People",
  Technology: "Technology",
  Year: "Years",
  Decade: "Decades",
  Africa: "Africa through time",
  "Everyday life": "Everyday life",
  Journey: "Journeys",
  "What If?": "What If?",
  Era: "Eras",
};

const QUESTIONS = [
  "How did computers evolve?",
  "What was happening in Nigeria when the Berlin Wall fell?",
  "African leaders in the 1960s",
  "What technologies existed when I was born?",
  "How did people communicate before mobile phones?",
];
const TOPICS = ["Nigeria", "Apollo", "Mandela", "Benin", "1960", "vaccine", "Lagos", "independence"];

const RECENT_KEY = "chronos-recent";
interface Recent {
  title: string;
  href: string;
  type: string;
}

// Recently opened results live in this browser only.
const recentListeners = new Set<() => void>();
const EMPTY: Recent[] = [];
let recentCache: { raw: string | null; list: Recent[] } = { raw: null, list: EMPTY };
function readRecent(): Recent[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (raw !== recentCache.raw) recentCache = { raw, list: raw ? (JSON.parse(raw) as Recent[]) : EMPTY };
    return recentCache.list;
  } catch {
    return EMPTY;
  }
}
function writeRecent(list: Recent[]) {
  try {
    if (list.length) localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    else localStorage.removeItem(RECENT_KEY);
  } catch {
    /* Storage unavailable: recent items are simply not kept. */
  }
  recentListeners.forEach((l) => l());
}
const subscribeRecent = (l: () => void) => {
  recentListeners.add(l);
  return () => recentListeners.delete(l);
};

/**
 * Search across the whole archive. Understands plain questions, years and
 * decades; filters by kind of record and by decade. State lives in the URL
 * (?q=…&type=…&decade=…) so a search can be shared or refreshed.
 */
export function SearchBox({ index, minYear, maxYear }: { index: SearchRecord[]; minYear: number; maxYear: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [type, setType] = useState<SearchType | "All">((params.get("type") as SearchType) ?? "All");
  const [decade, setDecade] = useState<number | undefined>(params.get("decade") ? Number(params.get("decade")) : undefined);
  const recent = useSyncExternalStore(subscribeRecent, readRecent, () => EMPTY);
  const inputId = useId();

  // Keep the address bar in step without adding history entries.
  const leaving = useRef(false);
  useEffect(() => {
    const t = setTimeout(() => {
      // A result was opened: do not pull the visitor back to the search page.
      if (leaving.current) return;
      const next = new URLSearchParams();
      if (query.trim()) next.set("q", query.trim());
      if (type !== "All") next.set("type", type);
      if (decade !== undefined) next.set("decade", String(decade));
      const qs = next.toString();
      if (qs === new URLSearchParams(window.location.search).toString()) return;
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [query, type, decade, pathname, router]);

  const prepared = useMemo(() => prepare(index), [index]);
  const active = query.trim().length > 0 || decade !== undefined;
  const outcome = useMemo(
    () => (active ? search(prepared, parseQuery(query, minYear, maxYear), { type, decade }) : null),
    [prepared, query, type, decade, active, minYear, maxYear],
  );

  const remember = (r: SearchRecord) => {
    leaving.current = true;
    writeRecent([{ title: r.title, href: r.href, type: r.type }, ...readRecent().filter((x) => x.href !== r.href)].slice(0, 6));
  };
  const total = outcome ? Object.values(outcome.counts).reduce((a, b) => a + (b ?? 0), 0) : 0;
  const decadeOptions: number[] = [];
  for (let d = Math.floor(minYear / 10) * 10; d <= maxYear; d += 10) decadeOptions.push(d);

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={inputId} className="sr-only">
          Search the archive
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-0 top-1/2 h-6 w-6 -translate-y-1/2 text-gold" strokeWidth={1.5} aria-hidden="true" />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a question, or search a person, place, year or invention…"
            autoComplete="off"
            className="w-full border-0 border-b border-line-strong bg-transparent py-5 pl-11 pr-2 font-serif text-xl text-parchment placeholder:text-dim focus-visible:border-gold md:text-3xl"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-3">
            <label htmlFor={`${inputId}-decade`} className="text-[0.68rem] uppercase tracking-[0.18em] text-dim">
              Decade
            </label>
            <select
              id={`${inputId}-decade`}
              value={decade ?? ""}
              onChange={(e) => setDecade(e.target.value ? Number(e.target.value) : undefined)}
              className="border-0 border-b border-line-strong bg-ink-900 py-1.5 pl-0 pr-6 font-serif text-lg text-parchment focus-visible:border-gold"
            >
              <option value="">Any time</option>
              {decadeOptions.map((d) => (
                <option key={d} value={d}>
                  {d}s
                </option>
              ))}
            </select>
          </div>
          {(type !== "All" || decade !== undefined) && (
            <button
              type="button"
              onClick={() => {
                setType("All");
                setDecade(undefined);
              }}
              className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-muted hover:text-gold-bright"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      </form>

      {!active && (
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-dim">Ask the archive</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {QUESTIONS.map((q) => (
                <li key={q}>
                  <button type="button" onClick={() => setQuery(q)} className="group flex w-full items-center justify-between gap-4 py-3.5 text-left font-serif text-xl text-parchment/90 hover:text-gold-bright">
                    {q}
                    <ArrowRight className="h-4 w-4 shrink-0 text-dim group-hover:text-gold-bright" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs uppercase tracking-[0.18em] text-dim">Or try</p>
            <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-2">
              {TOPICS.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => setQuery(s)} className="border-b border-line-strong py-1 font-serif text-xl italic text-parchment/85 hover:border-gold hover:text-gold-bright">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          {recent.length > 0 && (
            <div data-testid="recently-viewed">
              <div className="flex items-baseline justify-between">
                <p className="text-xs uppercase tracking-[0.18em] text-dim">Recently opened</p>
                <button type="button" onClick={() => writeRecent([])} className="text-xs text-muted underline-offset-4 hover:text-gold-bright hover:underline">
                  Clear
                </button>
              </div>
              <ul className="mt-3 space-y-3">
                {recent.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group block">
                      <span className="block text-[0.66rem] uppercase tracking-[0.18em] text-copper-bright">{r.type}</span>
                      <span className="font-serif text-lg leading-snug text-parchment group-hover:text-gold-bright">{r.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-dim">Kept in this browser only.</p>
            </div>
          )}
        </div>
      )}

      {outcome && (
        <>
          {outcome.answers.map((a) => (
            <section key={a.kind + a.heading} className="mt-10 border-l border-gold pl-6 md:pl-9" aria-label="From the archive" data-testid="search-answer">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold">From the archive</p>
              <h2 className="display mt-2 text-3xl text-parchment md:text-4xl">{a.heading}</h2>
              {a.lines.length > 0 && (
                <dl className="mt-5 space-y-3">
                  {a.lines.map((l, i) => (
                    <div key={i} className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[9rem_minmax(0,1fr)]">
                      <dt className="text-xs uppercase tracking-[0.16em] text-copper-bright">{l.label}</dt>
                      <dd className="leading-relaxed text-parchment/90">{l.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-5 max-w-[70ch] text-xs leading-relaxed text-dim">{a.note}</p>
              <ul className="mt-5 flex flex-wrap gap-3">
                {a.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="btn btn-ghost">
                      {l.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-1 border-b border-line" role="group" aria-label="Filter results by kind">
            <FilterChip label="Everything" count={total} on={type === "All"} onClick={() => setType("All")} />
            {TYPES.filter((t) => outcome.counts[t]).map((t) => (
              <FilterChip key={t} label={TYPE_LABEL[t]} count={outcome.counts[t]!} on={type === t} onClick={() => setType(type === t ? "All" : t)} />
            ))}
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite" data-testid="search-count">
            {outcome.results.length} {outcome.results.length === 1 ? "result" : "results"}
            {query.trim() ? ` for “${query.trim()}”` : ""}
            {decade !== undefined ? ` in the ${decade}s` : ""}
          </p>

          <ol className="mt-4 border-t border-line" data-testid="search-results">
            {outcome.results.map((r) => (
              <li key={r.href}>
                <Link href={r.href} onClick={() => remember(r)} className="group grid gap-x-8 gap-y-1 border-b border-line py-6 md:grid-cols-[9rem_minmax(0,1fr)]">
                  <span className="text-xs uppercase tracking-[0.18em] text-copper-bright">{r.type}</span>
                  <span>
                    <span className="font-serif text-2xl leading-tight text-parchment group-hover:text-gold-bright">{r.title}</span>
                    <span className="mt-1 block text-xs text-dim">{r.meta}</span>
                    <span className="mt-2 line-clamp-2 block max-w-[70ch] text-sm leading-relaxed text-muted">{r.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          {outcome.results.length === 0 && outcome.answers.length === 0 && (
            <p className="mt-10 font-serif text-2xl text-parchment">
              Nothing in the archive matches that yet. Try a broader word, a place or a year.
            </p>
          )}
        </>
      )}
    </div>
  );
}

function FilterChip({ label, count, on, onClick }: { label: string; count: number; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`-mb-px inline-flex items-baseline gap-1.5 border-b py-2.5 font-serif text-xl transition-colors ${
        on ? "border-gold text-gold-bright" : "border-transparent text-parchment/80 hover:text-gold-bright"
      }`}
    >
      {label} <span className="font-sans text-[0.68rem] tabular-nums text-dim">{count}</span>
    </button>
  );
}
