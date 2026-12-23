"use client";

import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { SearchRecord } from "@/lib/content";
import { parseQuery, prepare, search } from "@/lib/search";

const SUGGESTIONS = [
  { label: "Nigeria’s independence", href: "/events/nigerian-independence" },
  { label: "The Mali Empire", href: "/africa/mali-empire" },
  { label: "The world in 1969", href: "/time-machine/1969" },
  { label: "History on the map", href: "/atlas" },
  { label: "How events connect", href: "/connections" },
  { label: "Lagos in 1960", href: "/everyday-life/lagos-1960" },
];
const MAX = 8;

/**
 * Search from anywhere: the header button, Ctrl or ⌘ with K, or the slash key.
 * The index is fetched the first time the panel opens. Without JavaScript the
 * button is an ordinary link to the search page.
 */
export function QuickSearch({ minYear, maxYear }: { minYear: number; maxYear: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchRecord[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [cursor, setCursor] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const titleId = useId();

  const show = useCallback(() => {
    setOpen(true);
    setQuery("");
    setCursor(0);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  // Keyboard shortcuts. The slash key is ignored while the visitor is typing somewhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open || index) return;
    let live = true;
    fetch("/data/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: SearchRecord[]) => live && setIndex(data))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [open, index]);

  const prepared = useMemo(() => (index ? prepare(index) : null), [index]);
  const trimmed = query.trim();
  const results = useMemo(
    () => (prepared && trimmed ? search(prepared, parseQuery(trimmed, minYear, maxYear)).results.slice(0, MAX) : []),
    [prepared, trimmed, minYear, maxYear],
  );
  const allHref = `/search?q=${encodeURIComponent(trimmed)}`;
  const active = Math.min(cursor, results.length);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor(Math.min(active + 1, results.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor(Math.max(active - 1, 0));
    } else if (e.key === "Enter" && trimmed) {
      e.preventDefault();
      close();
      router.push(results[active]?.href ?? allHref);
    }
  };

  return (
    <>
      <Link
        href="/search"
        aria-label="Search the archive"
        aria-keyshortcuts="Control+K Meta+K /"
        title="Search (Ctrl K or /)"
        className="flex h-11 w-11 items-center justify-center text-parchment/80 transition-colors hover:text-gold-bright"
        onClick={(e) => {
          // On the search page itself the link just goes to the page's own box.
          if (pathname === "/search" || e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          show();
        }}
        data-testid="quick-search-open"
      >
        <Search className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
      </Link>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={close}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="quick-search m-0 mx-auto mt-[8vh] w-[min(42rem,calc(100vw-1.5rem))] max-w-none border border-line-strong bg-ink-900 p-0 text-parchment"
        data-testid="quick-search"
      >
        {open && (
          <div onKeyDown={onKeyDown}>
            <h2 id={titleId} className="sr-only">
              Search the archive
            </h2>
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls={listId}
                aria-activedescendant={trimmed ? `${listId}-${active}` : undefined}
                aria-label="Search the archive"
                autoComplete="off"
                enterKeyHint="search"
                placeholder="A person, a place, a year, a question…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                className="h-16 min-w-0 flex-1 bg-transparent font-serif text-2xl text-parchment outline-none placeholder:text-dim [&::-webkit-search-cancel-button]:hidden"
                data-testid="quick-search-input"
              />
              <button type="button" onClick={close} aria-label="Close search" className="flex h-11 w-11 shrink-0 items-center justify-center text-parchment/70 hover:text-gold-bright">
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {!trimmed ? (
                <div className="p-5">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-dim">Good places to start</p>
                  <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
                    {SUGGESTIONS.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} onClick={close} className="group flex items-center justify-between gap-3 border-b border-line py-3 font-serif text-xl text-parchment hover:text-gold-bright">
                          {s.label}
                          <ArrowRight className="h-3.5 w-3.5 text-dim group-hover:text-gold-bright" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : failed ? (
                <p className="p-5 text-sm text-muted">
                  The index could not be loaded.{" "}
                  <Link href={allHref} onClick={close} className="link-gold">
                    Search on the full page instead
                  </Link>
                  .
                </p>
              ) : !prepared ? (
                <p className="p-5 text-sm text-muted" role="status">
                  Opening the index…
                </p>
              ) : (
                <ul id={listId} role="listbox" aria-label="Results">
                  {results.map((r, i) => (
                    <li key={r.href} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                      <Link
                        href={r.href}
                        onClick={close}
                        onMouseEnter={() => setCursor(i)}
                        tabIndex={-1}
                        className={`flex items-baseline gap-4 border-b border-line px-5 py-3 ${i === active ? "bg-ink-800" : ""}`}
                        data-testid="quick-search-result"
                      >
                        <span className="w-24 shrink-0 text-[0.66rem] uppercase tracking-[0.16em] text-copper-bright">{r.type}</span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate font-serif text-xl ${i === active ? "text-gold-bright" : "text-parchment"}`}>{r.title}</span>
                          <span className="block truncate text-xs text-dim">{r.meta}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li id={`${listId}-${results.length}`} role="option" aria-selected={active === results.length}>
                    <Link
                      href={allHref}
                      onClick={close}
                      onMouseEnter={() => setCursor(results.length)}
                      tabIndex={-1}
                      className={`flex items-center justify-between gap-4 px-5 py-4 text-sm ${active === results.length ? "bg-ink-800 text-gold-bright" : "text-muted"}`}
                    >
                      <span>{results.length ? `See every result for “${trimmed}”` : `Nothing matched quickly. Try the full search for “${trimmed}”`}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              )}
            </div>

            <p className="hidden items-center gap-5 border-t border-line px-5 py-3 text-[0.68rem] uppercase tracking-[0.16em] text-dim sm:flex" aria-hidden="true">
              <span>↑ ↓ to move</span>
              <span className="flex items-center gap-1.5">
                <CornerDownLeft className="h-3 w-3" /> to open
              </span>
              <span>Esc to close</span>
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
