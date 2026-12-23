"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Search, Star, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EventCategory } from "@/lib/types";

export interface TimelineEvent {
  slug: string;
  title: string;
  year: number;
  date: string;
  location: string;
  summary: string;
  categories: EventCategory[];
  african: boolean;
  nigeria: boolean;
  region: string;
  /** Many other entries in the archive point to this event. */
  landmark: boolean;
  image?: { src: string; alt: string };
}

interface Props {
  events: TimelineEvent[];
  categories: { slug: EventCategory; label: string }[];
  regions: { slug: string; label: string }[];
}

type Zoom = "century" | "decade" | "year";
const ZOOMS: { slug: Zoom; label: string; hint: string }[] = [
  { slug: "century", label: "Century", hint: "Every event on one line" },
  { slug: "decade", label: "Decade", hint: "Events grouped by decade" },
  { slug: "year", label: "Year", hint: "Events grouped by year" },
];
const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/**
 * Filterable chronological timeline. The active filters live in the URL
 * (?category=space,medicine&nigeria=1&region=africa&decade=1960&q=lagos&zoom=year&major=1)
 * so any view can be bookmarked, shared or refreshed.
 */
export function TimelineExplorer({ events, categories, regions }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const active = useMemo(() => {
    const valid = new Set(categories.map((c) => c.slug));
    return new Set(
      (params.get("category") ?? "")
        .split(",")
        .filter((c): c is EventCategory => valid.has(c as EventCategory)),
    );
  }, [params, categories]);
  const nigeriaOnly = params.get("nigeria") === "1";
  const majorOnly = params.get("major") === "1";
  const region = regions.some((r) => r.slug === params.get("region")) ? params.get("region")! : "";
  const decade = /^(19|20)\d0$/.test(params.get("decade") ?? "") ? Number(params.get("decade")) : undefined;
  const zoom: Zoom = ZOOMS.some((z) => z.slug === params.get("zoom")) ? (params.get("zoom") as Zoom) : "decade";
  const urlQuery = params.get("q") ?? "";
  const [text, setText] = useState(urlQuery);
  const [jump, setJump] = useState("");
  const [jumpNote, setJumpNote] = useState("");

  // The most recently requested query string; the router applies it a moment later.
  const latest = useRef(params.toString());
  useEffect(() => {
    latest.current = params.toString();
  }, [params]);

  /** Change any part of the view; everything else is kept. */
  const set = (changes: Record<string, string | undefined>) => {
    // Build on the latest requested view, so two quick changes do not overwrite each other.
    const q = new URLSearchParams(latest.current);
    for (const [k, v] of Object.entries(changes)) {
      if (v) q.set(k, v);
      else q.delete(k);
    }
    const qs = q.toString();
    latest.current = qs;
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const clearAll = () => {
    setText("");
    latest.current = zoom === "decade" ? "" : `zoom=${zoom}`;
    router.replace(zoom === "decade" ? pathname : `${pathname}?zoom=${zoom}`, { scroll: false });
  };

  // Typing updates the address after a short pause.
  useEffect(() => {
    if (text.trim() === urlQuery) return;
    const t = setTimeout(() => set({ q: text.trim() || undefined }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const toggle = (slug: EventCategory) => {
    const next = new Set(active);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    set({ category: [...next].join(",") || undefined });
  };

  const filtered = useMemo(() => {
    const words = norm(urlQuery).split(/\s+/).filter(Boolean);
    return events.filter((e) => {
      if (nigeriaOnly && !e.nigeria) return false;
      if (majorOnly && !e.landmark) return false;
      if (region && e.region !== region) return false;
      if (decade !== undefined && (e.year < decade || e.year > decade + 9)) return false;
      if (words.length) {
        const hay = norm(`${e.title} ${e.summary} ${e.location} ${e.date}`);
        if (!words.every((w) => hay.includes(w))) return false;
      }
      if (active.size === 0) return true;
      return e.categories.some((c) => active.has(c));
    });
  }, [events, active, nigeriaOnly, majorOnly, region, decade, urlQuery]);

  const decadeOptions = useMemo(() => [...new Set(events.map((e) => Math.floor(e.year / 10) * 10))].sort((a, b) => a - b), [events]);

  /** Scroll to the first visible event in or after a year. */
  const jumpToYear = (e: React.FormEvent) => {
    e.preventDefault();
    const y = Number(jump);
    if (!Number.isInteger(y) || jump.trim().length !== 4) {
      setJumpNote("Enter a four-digit year.");
      return;
    }
    const target = filtered.find((ev) => ev.year >= y) ?? filtered[filtered.length - 1];
    if (!target) {
      setJumpNote("No events in this view.");
      return;
    }
    setJumpNote(target.year === y ? "" : `Nothing listed for ${y} in this view; showing ${target.year}.`);
    const el = document.getElementById(`e-${target.slug}`);
    el?.scrollIntoView({ block: "center" });
    el?.querySelector("a")?.focus({ preventScroll: true });
  };

  const groups = useMemo(() => {
    const map = new Map<number, TimelineEvent[]>();
    for (const e of filtered) {
      const decade = Math.floor(e.year / 10) * 10;
      map.set(decade, [...(map.get(decade) ?? []), e]);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [filtered]);

  const counts = useMemo(() => {
    const c = new Map<EventCategory, number>();
    for (const e of events) for (const cat of e.categories) c.set(cat, (c.get(cat) ?? 0) + 1);
    return c;
  }, [events]);

  const hasFilters = active.size > 0 || nigeriaOnly || majorOnly || Boolean(region) || decade !== undefined || Boolean(urlQuery);
  const byYear = useMemo(() => {
    const map = new Map<number, TimelineEvent[]>();
    for (const e of filtered) map.set(e.year, [...(map.get(e.year) ?? []), e]);
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [filtered]);
  // Controls are set as type on a rule, not as boxes: the pressed state is an underline and a change of colour.
  const selectClass = "border-0 border-b border-line-strong bg-ink-900 py-1.5 pl-0 pr-6 font-serif text-base normal-case tracking-normal text-parchment focus-visible:border-gold";
  const toggleClass = (on: boolean, tone: "gold" | "copper" = "gold") =>
    `shrink-0 whitespace-nowrap border-b py-1.5 font-serif text-[1.05rem] transition-colors ${
      on
        ? tone === "gold"
          ? "border-gold text-gold-bright"
          : "border-copper text-copper-bright"
        : `border-transparent text-parchment/80 ${tone === "gold" ? "hover:text-gold-bright" : "hover:text-copper-bright"}`
    }`;
  const countClass = "ml-1.5 font-sans text-[0.68rem] tabular-nums text-dim";

  return (
    <div className="container-page">
      <div className="top-[4.5rem] z-30 -mx-5 lg:sticky border-y border-line bg-ink-900/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex items-center gap-4">
          <p id="filter-label" className="hidden shrink-0 text-[0.7rem] uppercase tracking-[0.2em] text-dim md:block">
            Filter
          </p>
          <div
            role="group"
            aria-labelledby="filter-label"
            className="no-scrollbar -my-1 flex flex-1 gap-x-6 overflow-x-auto py-1"
          >
            {categories.map((c) => {
              const on = active.has(c.slug);
              return (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c.slug)}
                  className={toggleClass(on)}
                >
                  {c.label}
                  <span className={countClass}>{counts.get(c.slug) ?? 0}</span>
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={nigeriaOnly}
              onClick={() => set({ nigeria: nigeriaOnly ? undefined : "1" })}
              className={toggleClass(nigeriaOnly, "copper")}
            >
              Nigerian history
              <span className={countClass}>{events.filter((e) => e.nigeria).length}</span>
            </button>
            <button
              type="button"
              aria-pressed={majorOnly}
              onClick={() => set({ major: majorOnly ? undefined : "1" })}
              className={`inline-flex items-center gap-1.5 ${toggleClass(majorOnly)}`}
            >
              <Star className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" /> Landmarks only
            </button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
          <div className="relative min-w-40 flex-1 sm:max-w-xs">
            <label htmlFor="tl-q" className="sr-only">
              Search the timeline
            </label>
            <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-dim" aria-hidden="true" />
            <input
              id="tl-q"
              type="search"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Search the timeline"
              className="w-full border-0 border-b border-line-strong bg-transparent py-1.5 pl-6 pr-2 font-serif text-base text-parchment placeholder:text-dim focus-visible:border-gold"
            />
          </div>
          <label className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-dim">
            Region
            <select value={region} onChange={(e) => set({ region: e.target.value || undefined })} className={selectClass} data-testid="tl-region">
              <option value="">Everywhere</option>
              {regions.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-dim">
            Decade
            <select value={decade ?? ""} onChange={(e) => set({ decade: e.target.value || undefined })} className={selectClass} data-testid="tl-decade">
              <option value="">All</option>
              {decadeOptions.map((d) => (
                <option key={d} value={d}>
                  {d}s
                </option>
              ))}
            </select>
          </label>
          <form onSubmit={jumpToYear} className="flex items-center gap-2">
            <label htmlFor="tl-year" className="text-[0.68rem] uppercase tracking-[0.16em] text-dim">
              Go to year
            </label>
            <input
              id="tl-year"
              inputMode="numeric"
              maxLength={4}
              value={jump}
              onChange={(e) => setJump(e.target.value.replace(/\D/g, ""))}
              placeholder="1960"
              className="w-14 border-0 border-b border-line-strong bg-transparent py-1.5 font-serif text-base tabular-nums text-parchment placeholder:text-dim focus-visible:border-gold"
            />
            <button type="submit" className="border-b border-transparent py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-gold hover:border-gold hover:text-gold-bright">
              Go
            </button>
          </form>
          <div role="group" aria-label="Zoom level" className="ml-auto flex items-baseline gap-x-5">
            <span className="text-[0.68rem] uppercase tracking-[0.16em] text-dim" aria-hidden="true">
              Zoom
            </span>
            {ZOOMS.map((z) => (
              <button
                key={z.slug}
                type="button"
                aria-pressed={zoom === z.slug}
                title={z.hint}
                onClick={() => set({ zoom: z.slug === "decade" ? undefined : z.slug })}
                className={toggleClass(zoom === z.slug)}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>
        {jumpNote && (
          <p role="status" className="mt-2 text-xs text-copper-bright">
            {jumpNote}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between gap-4 text-xs text-muted">
          <p aria-live="polite">
            Showing <span className="tabular-nums text-parchment">{filtered.length}</span> of {events.length} events
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 text-gold-bright hover:underline"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      </div>

      {groups.length > 1 && (
        <nav aria-label="Jump to decade" className="no-scrollbar mt-8 flex gap-5 overflow-x-auto text-sm">
          {groups.map(([decade]) => (
            <a key={decade} href={`#d${decade}`} className="shrink-0 font-serif text-lg text-muted hover:text-gold-bright">
              {decade}s
            </a>
          ))}
        </nav>
      )}

      {filtered.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-serif text-3xl text-parchment">No events match these filters.</p>
          <p className="mt-3 text-muted">Try removing a filter to widen the view.</p>
          <button type="button" className="btn btn-ghost mt-8" onClick={clearAll}>
            Clear filters
          </button>
        </div>
      )}

      {zoom === "century" && (
        <div className="mt-10" data-testid="tl-view-century">
          {groups.map(([d, list]) => (
            <section key={d} id={`d${d}`} aria-labelledby={`d${d}-h`} className="grid gap-x-10 border-t border-line py-6 md:grid-cols-[9rem_minmax(0,1fr)]">
              <h2 id={`d${d}-h`} className="display text-4xl text-gold">
                {d}s
              </h2>
              <ol className="mt-3 md:mt-1">
                {list.map((e) => (
                  <li key={e.slug} id={`e-${e.slug}`} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-x-4 py-1.5">
                    <span className="text-sm tabular-nums text-dim">{e.year}</span>
                    <Link href={`/events/${e.slug}`} className={`font-serif text-lg leading-snug hover:text-gold-bright ${e.landmark ? "text-gold-bright" : "text-parchment/90"}`}>
                      {e.landmark && <Star className="mr-1.5 inline h-3.5 w-3.5 -translate-y-0.5" strokeWidth={1.5} aria-label="Landmark event" />}
                      {e.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      )}

      {zoom !== "century" && (
      <div className="mt-10" data-testid={`tl-view-${zoom}`}>
        {(zoom === "year" ? byYear : groups).map(([decade, list]) => (
          <section key={decade} id={`d${decade}`} aria-labelledby={`d${decade}-h`} className="relative grid gap-x-10 lg:grid-cols-[9rem_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-56 lg:self-start lg:pb-10">
              <h2 id={`d${decade}-h`} className="display text-5xl text-gold md:text-6xl">
                {zoom === "year" ? decade : `${decade}s`}
              </h2>
              <Link
                href={zoom === "year" ? `/time-machine/${decade}` : `/decades/${decade}s`}
                className="mt-2 inline-block text-xs uppercase tracking-[0.18em] text-muted hover:text-gold-bright"
              >
                {zoom === "year" ? "The world this year" : "Enter the decade"}
              </Link>
            </div>
            <ol className={`relative mb-16 mt-6 border-l border-line-strong lg:mt-3 ${zoom === "decade" ? "sm:ml-16" : ""}`}>
              <AnimatePresence initial={false} mode="popLayout">
                {list.map((e, i) => (
                  <motion.li
                    key={e.slug}
                    id={`e-${e.slug}`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="group relative scroll-mt-64 pb-10 pl-7 md:pl-10"
                  >
                    <span
                      className={`absolute top-2 rotate-45 border border-gold transition-colors group-hover:bg-gold ${
                        e.landmark ? "-left-[7px] h-[13px] w-[13px] bg-gold" : "-left-[5px] h-[9px] w-[9px] bg-ink-900"
                      }`}
                      aria-hidden="true"
                    />
                    {/* In the decade view each year is written once, in the margin beside its first event. */}
                    {zoom === "decade" && (i === 0 || list[i - 1].year !== e.year) && (
                      <span className="absolute -left-16 top-0 hidden w-12 text-right font-serif text-xl tabular-nums text-muted sm:block" aria-hidden="true">
                        {e.year}
                      </span>
                    )}
                    <div className={`grid gap-x-8 gap-y-5 sm:items-start ${e.landmark ? "sm:grid-cols-[minmax(0,1fr)_16rem]" : "sm:grid-cols-[minmax(0,1fr)_8.5rem]"}`}>
                      <div>
                        <p className="flex flex-wrap items-center gap-x-3 text-xs uppercase tracking-[0.18em] text-gold">
                          {e.date}
                          {e.landmark && (
                            <span className="inline-flex items-center gap-1 text-[0.62rem] text-gold-bright">
                              <Star className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" /> Landmark
                            </span>
                          )}
                        </p>
                        <h3 className={`mt-1.5 font-serif leading-tight text-parchment ${e.landmark ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                          <Link href={`/events/${e.slug}`} className="after:absolute after:inset-0 group-hover:text-gold-bright">
                            {e.title}
                          </Link>
                        </h3>
                        <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-muted">{e.summary}</p>
                        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-dim">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            {e.location}
                          </span>
                          <span className="text-copper-bright">
                            {e.categories
                              .map((c) => categories.find((x) => x.slug === c)?.label ?? c)
                              .join(" · ")}
                          </span>
                        </p>
                      </div>
                      {e.image && (
                        <div className={`relative hidden overflow-hidden bg-ink-800 sm:block ${e.landmark ? "aspect-[3/2]" : "aspect-[4/3]"}`}>
                          <Image src={e.image.src} alt={e.image.alt} fill sizes={e.landmark ? "256px" : "136px"} className="photo photo-zoom object-cover" />
                        </div>
                      )}
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </section>
        ))}
      </div>
      )}
      <p className="mt-6 text-xs leading-relaxed text-dim">
        <Star className="mr-1 inline h-3 w-3 -translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
        Landmark marks events that several other entries in this archive lead to or from. It is a measure of how connected an event is here, not a ranking of
        historical importance.
      </p>
    </div>
  );
}
