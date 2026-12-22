"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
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
  image?: { src: string; alt: string };
}

interface Props {
  events: TimelineEvent[];
  categories: { slug: EventCategory; label: string }[];
}

/**
 * Filterable chronological timeline. The active filters live in the URL
 * (?category=space,medicine&nigeria=1) so any view can be bookmarked or shared.
 */
export function TimelineExplorer({ events, categories }: Props) {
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

  const update = (next: Set<EventCategory>, nigeria: boolean) => {
    const q = new URLSearchParams();
    if (next.size) q.set("category", [...next].join(","));
    if (nigeria) q.set("nigeria", "1");
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggle = (slug: EventCategory) => {
    const next = new Set(active);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    update(next, nigeriaOnly);
  };

  const filtered = useMemo(
    () =>
      events.filter((e) => {
        if (nigeriaOnly && !e.nigeria) return false;
        if (active.size === 0) return true;
        return e.categories.some((c) => active.has(c));
      }),
    [events, active, nigeriaOnly],
  );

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

  const hasFilters = active.size > 0 || nigeriaOnly;

  return (
    <div className="container-page">
      <div className="sticky top-[4.5rem] z-30 -mx-5 border-y border-line bg-ink-900/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex items-center gap-4">
          <p id="filter-label" className="hidden shrink-0 text-[0.7rem] uppercase tracking-[0.2em] text-dim md:block">
            Filter
          </p>
          <div
            role="group"
            aria-labelledby="filter-label"
            className="no-scrollbar -my-1 flex flex-1 gap-2 overflow-x-auto py-1"
          >
            {categories.map((c) => {
              const on = active.has(c.slug);
              return (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c.slug)}
                  className={`shrink-0 whitespace-nowrap border px-3.5 py-2 text-xs transition-colors ${
                    on
                      ? "border-gold bg-gold text-ink-950"
                      : "border-line text-parchment/85 hover:border-gold hover:text-gold-bright"
                  }`}
                >
                  {c.label}
                  <span className={`ml-2 tabular-nums ${on ? "text-ink-950/70" : "text-dim"}`}>
                    {counts.get(c.slug) ?? 0}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={nigeriaOnly}
              onClick={() => update(active, !nigeriaOnly)}
              className={`shrink-0 whitespace-nowrap border px-3.5 py-2 text-xs transition-colors ${
                nigeriaOnly
                  ? "border-copper bg-copper text-ink-950"
                  : "border-line text-parchment/85 hover:border-copper hover:text-copper-bright"
              }`}
            >
              Nigeria only
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 text-xs text-muted">
          <p aria-live="polite">
            Showing <span className="tabular-nums text-parchment">{filtered.length}</span> of {events.length} events
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => update(new Set(), false)}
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
          <button type="button" className="btn btn-ghost mt-8" onClick={() => update(new Set(), false)}>
            Clear filters
          </button>
        </div>
      )}

      <div className="mt-10">
        {groups.map(([decade, list]) => (
          <section key={decade} id={`d${decade}`} aria-labelledby={`d${decade}-h`} className="relative grid gap-x-10 md:grid-cols-[9rem_minmax(0,1fr)]">
            <div className="md:sticky md:top-56 md:self-start md:pb-10">
              <h2 id={`d${decade}-h`} className="display text-5xl text-gold md:text-6xl">
                {decade}s
              </h2>
              <Link href={`/decades/${decade}s`} className="mt-2 inline-block text-xs uppercase tracking-[0.18em] text-muted hover:text-gold-bright">
                Enter the decade
              </Link>
            </div>
            <ol className="relative mb-16 mt-6 border-l border-line-strong md:mt-3">
              <AnimatePresence initial={false} mode="popLayout">
                {list.map((e) => (
                  <motion.li
                    key={e.slug}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="group relative pb-10 pl-7 md:pl-10"
                  >
                    <span
                      className="absolute -left-[5px] top-2 h-[9px] w-[9px] rotate-45 border border-gold bg-ink-900 transition-colors group-hover:bg-gold"
                      aria-hidden="true"
                    />
                    <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_11rem] sm:items-start">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-gold">{e.date}</p>
                        <h3 className="mt-1.5 font-serif text-2xl leading-tight text-parchment md:text-3xl">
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
                        <div className="relative hidden aspect-[4/3] overflow-hidden bg-ink-800 sm:block">
                          <Image src={e.image.src} alt={e.image.alt} fill sizes="176px" className="photo photo-zoom object-cover" />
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
    </div>
  );
}
