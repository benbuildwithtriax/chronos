"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState } from "react";

export interface SearchRecord {
  type: string;
  title: string;
  text: string;
  href: string;
  meta: string;
}

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** Client-side search across the whole archive. The query is kept in the URL (?q=). */
export function SearchBox({ index }: { index: SearchRecord[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const inputId = useId();

  // Keep the address bar in step with the query without adding history entries.
  useEffect(() => {
    const t = setTimeout(() => {
      const q = query.trim();
      router.replace(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [query, pathname, router]);

  const prepared = useMemo(
    () => index.map((r) => ({ r, title: normalise(r.title), body: normalise(`${r.text} ${r.meta} ${r.type}`) })),
    [index],
  );

  const results = useMemo(() => {
    const terms = normalise(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return prepared
      .map(({ r, title, body }) => {
        let score = 0;
        for (const t of terms) {
          if (title.includes(t)) score += title.startsWith(t) ? 6 : 4;
          else if (body.includes(t)) score += 1;
          else return { r, score: 0 };
        }
        return { r, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40)
      .map((x) => x.r);
  }, [prepared, query]);

  const suggestions = ["Nigeria", "Apollo", "Mandela", "internet", "1960", "vaccine", "Lagos", "independence"];

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={inputId} className="sr-only">
          Search the archive
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-gold" strokeWidth={1.5} aria-hidden="true" />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, people, decades, technology…"
            autoComplete="off"
            className="w-full border border-line-strong bg-ink-950/70 py-5 pl-16 pr-5 font-serif text-2xl text-parchment placeholder:text-dim focus-visible:border-gold md:text-3xl"
          />
        </div>
      </form>

      {!query.trim() && (
        <div className="mt-8">
          <p className="text-xs uppercase tracking-[0.18em] text-dim">Try</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => setQuery(s)}
                  className="border border-line px-3.5 py-2 text-sm text-parchment/85 hover:border-gold hover:text-gold-bright"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-10 text-sm text-muted" aria-live="polite">
        {query.trim() ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query.trim()}”` : ""}
      </p>

      <ol className="mt-4 border-t border-line">
        {results.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="group grid gap-x-8 gap-y-1 border-b border-line py-6 md:grid-cols-[9rem_minmax(0,1fr)]">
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

      {query.trim() && results.length === 0 && (
        <p className="mt-10 font-serif text-2xl text-parchment">
          Nothing in the archive matches that yet. Try a broader word, a place or a year.
        </p>
      )}
    </div>
  );
}
