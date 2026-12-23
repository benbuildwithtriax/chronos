"use client";

import { ArrowRight, MapPin, Pause, Play, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MapView } from "@/lib/geo";
import type { EventCategory } from "@/lib/types";

export interface AtlasEvent {
  slug: string;
  title: string;
  year: number;
  date: string;
  categories: EventCategory[];
  /** What the marker stands for when it is wider than the point. */
  area?: string;
}

export interface AtlasPoint {
  /** URL-safe key for the place. */
  key: string;
  name: string;
  x: number;
  y: number;
  events: AtlasEvent[];
}

interface Props {
  points: AtlasPoint[];
  unplaced: { slug: string; title: string; year: number; reason: string }[];
  views: MapView[];
  categories: { slug: EventCategory; label: string }[];
  map: { land: string; rivers: string };
  minYear: number;
  maxYear: number;
}

type Box = [number, number, number, number];

/** Eases the SVG viewBox from one framing to another. */
function useAnimatedBox(target: Box): Box {
  const [box, setBox] = useState<Box>(target);
  const current = useRef<Box>(target);
  useEffect(() => {
    const from = current.current;
    if (from.every((v, i) => v === target[i])) return;
    // With reduced motion the new framing is applied on the next frame, without travel.
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 700;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      const e = 1 - Math.pow(1 - t, 3);
      const next = from.map((v, i) => v + (target[i] - v) * e) as Box;
      current.current = next;
      setBox(next);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return box;
}

/**
 * The Atlas of the modern archive: every event that happened in a place,
 * marked where it happened. The year control fills the map in chronological
 * order; the view, year, theme and chosen place are kept in the URL.
 */
export function WorldAtlas({ points, unplaced, views, categories, map, minYear, maxYear }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const view = views.find((v) => v.slug === params.get("view")) ?? views[0];
  const paramYear = Number(params.get("year"));
  const year = paramYear >= minYear && paramYear <= maxYear ? Math.round(paramYear) : maxYear;
  const category = categories.find((c) => c.slug === params.get("theme"))?.slug;
  const selected = points.find((p) => p.key === params.get("place"));

  const [playing, setPlaying] = useState(false);
  // While the slider is dragged or travel is running, the year is held locally and written to the URL when it settles.
  const [liveYear, setLiveYear] = useState<number | null>(null);
  const shownYear = liveYear ?? year;
  const yearRef = useRef(shownYear);
  useEffect(() => {
    yearRef.current = shownYear;
  }, [shownYear]);

  const update = useCallback(
    (changes: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(changes)) {
        if (v === null) next.delete(k);
        else next.set(k, v);
      }
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const commitYear = useCallback(
    (y: number) => {
      setLiveYear(null);
      update({ year: y === maxYear ? null : String(y) });
    },
    [maxYear, update],
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const next = yearRef.current + 1;
      if (next > maxYear) {
        setPlaying(false);
        return;
      }
      setLiveYear(next);
    }, 140);
    return () => window.clearInterval(id);
  }, [playing, maxYear]);

  // When travel stops, record where it stopped.
  const wasPlaying = useRef(false);
  useEffect(() => {
    if (wasPlaying.current && !playing && liveYear !== null) commitYear(liveYear);
    wasPlaying.current = playing;
  }, [playing, liveYear, commitYear]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (shownYear >= maxYear) setLiveYear(minYear);
    setPlaying(true);
  };

  const box = useAnimatedBox(view.box);
  const zoom = box[2] / views[0].box[2];

  const visible = useMemo(
    () =>
      points
        .map((p) => ({ ...p, shown: p.events.filter((e) => e.year <= shownYear && (!category || e.categories.includes(category))) }))
        .filter((p) => p.shown.length > 0),
    [points, shownYear, category],
  );
  const total = visible.reduce((n, p) => n + p.shown.length, 0);
  const recent = useMemo(
    () =>
      visible
        .flatMap((p) => p.shown.filter((e) => e.year > shownYear - 10).map((e) => ({ ...e, place: p })))
        .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title)),
    [visible, shownYear],
  );
  const selectedShown = selected ? (visible.find((p) => p.key === selected.key)?.shown ?? []) : [];
  const offMap = unplaced.filter((u) => u.year <= shownYear);

  return (
    <div data-testid="world-atlas">
      {/* ── Controls ── */}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-line py-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Map framing">
          {views.map((v) => (
            <button
              key={v.slug}
              type="button"
              aria-pressed={v.slug === view.slug}
              onClick={() => update({ view: v.slug === views[0].slug ? null : v.slug })}
              className={`h-10 border px-3.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                v.slug === view.slug ? "border-gold bg-gold text-ink-950" : "border-line-strong text-parchment/85 hover:border-gold hover:text-gold-bright"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted">
          Theme
          <select
            value={category ?? ""}
            onChange={(e) => update({ theme: e.target.value || null })}
            className="h-10 border-0 border-b border-line-strong bg-ink-900 pl-0 pr-6 font-serif text-lg normal-case tracking-normal text-parchment focus-visible:border-gold"
            data-testid="atlas-theme"
          >
            <option value="">All themes</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-10">
        {/* ── The map ── */}
        <div>
          <div className="relative border border-line bg-ink-950">
            <svg
              viewBox={box.map((v) => v.toFixed(2)).join(" ")}
              className="block aspect-[16/9] w-full"
              preserveAspectRatio="xMidYMid meet"
              role="group"
              aria-label={`Map of ${view.label === "World" ? "the world" : view.label}: ${total} events in ${visible.length} places, ${minYear} to ${shownYear}`}
            >
              <use href={map.land} fill="#24211c" stroke="#c9a55c" strokeOpacity="0.45" strokeWidth={0.5 * zoom} strokeLinejoin="round" />
              <use href={map.rivers} stroke="#5d7d8f" strokeOpacity="0.5" strokeWidth={0.6 * zoom} />
              {visible.map((p) => {
                const isSelected = selected?.key === p.key;
                const fresh = p.shown.some((e) => e.year > shownYear - 10);
                const r = (3.2 + Math.sqrt(p.shown.length) * 2.1) * zoom;
                const label = `${p.name}: ${p.shown.length} ${p.shown.length === 1 ? "event" : "events"}`;
                return (
                  <g
                    key={p.key}
                    role="button"
                    tabIndex={0}
                    aria-label={label}
                    aria-pressed={isSelected}
                    onClick={() => update({ place: isSelected ? null : p.key })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        update({ place: isSelected ? null : p.key });
                      }
                    }}
                    className="atlas-marker cursor-pointer outline-none"
                    data-testid={`atlas-marker-${p.key}`}
                  >
                    <title>{label}</title>
                    {/* A generous target, so markers can be tapped on a phone. */}
                    <circle cx={p.x} cy={p.y} r={Math.max(r, 9 * zoom)} fill="transparent" />
                    {isSelected && <circle cx={p.x} cy={p.y} r={r + 4 * zoom} fill="none" stroke="#e3c98b" strokeWidth={1.2 * zoom} />}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={r}
                      fill={isSelected ? "#e3c98b" : fresh ? "#d6956d" : "#c9a55c"}
                      fillOpacity={isSelected ? 0.95 : fresh ? 0.85 : 0.42}
                      stroke={isSelected ? "#fff" : fresh ? "#f0c0a0" : "#c9a55c"}
                      strokeOpacity={isSelected || fresh ? 0.9 : 0.6}
                      strokeWidth={0.7 * zoom}
                      className="atlas-dot"
                    />
                  </g>
                );
              })}
              {selected && (
                <text
                  x={selected.x}
                  y={selected.y - (9 + Math.sqrt(selected.events.length) * 2.1) * zoom}
                  textAnchor="middle"
                  fontSize={13 * zoom}
                  className="font-sans"
                  fill="#ede5d5"
                  stroke="#09090a"
                  strokeWidth={3 * zoom}
                  paintOrder="stroke"
                  pointerEvents="none"
                >
                  {selected.name.split(",")[0]}
                </text>
              )}
            </svg>
            <p className="pointer-events-none absolute bottom-2 left-3 text-[0.62rem] text-dim">
              Larger marks hold more events. Copper marks are from the ten years to {shownYear}.
            </p>
          </div>

          {/* ── Year ── */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={togglePlay}
              className="flex h-11 items-center gap-2 border border-gold bg-gold px-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink-950 hover:bg-gold-bright"
              data-testid="atlas-play"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {playing ? "Pause" : shownYear >= maxYear ? "Replay the century" : "Play"}
            </button>
            <label className="flex min-w-[14rem] flex-1 items-center gap-4">
              <span className="sr-only">Show events up to the year</span>
              <input
                type="range"
                min={minYear}
                max={maxYear}
                value={shownYear}
                onChange={(e) => {
                  setPlaying(false);
                  setLiveYear(Number(e.target.value));
                }}
                onPointerUp={(e) => commitYear(Number(e.currentTarget.value))}
                onKeyUp={(e) => commitYear(Number(e.currentTarget.value))}
                onBlur={(e) => liveYear !== null && commitYear(Number(e.currentTarget.value))}
                aria-valuetext={`Up to ${shownYear}`}
                className="h-11 w-full accent-[#c9a55c]"
                data-testid="atlas-year"
              />
              <span className="display w-[4.6rem] shrink-0 text-right text-4xl tabular-nums text-gold-bright" data-testid="atlas-year-value">
                {shownYear}
              </span>
            </label>
          </div>
          <p className="mt-2 text-sm text-muted" aria-live={playing ? "off" : "polite"} data-testid="atlas-count">
            {total} {total === 1 ? "event" : "events"} in {visible.length} {visible.length === 1 ? "place" : "places"}, {minYear}–{shownYear}
            {category ? `, ${categories.find((c) => c.slug === category)?.label.toLowerCase()} only` : ""}.
          </p>
        </div>

        {/* ── What is at the chosen place, or what is new on the map ── */}
        <aside aria-label={selected ? selected.name : "Newest on the map"} className="lg:max-h-[38rem] lg:overflow-y-auto lg:pr-1" data-testid="atlas-panel">
          {selected ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-gold">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" /> Selected place
                  </p>
                  <h2 className="display mt-2 text-3xl text-parchment">{selected.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => update({ place: null })}
                  aria-label="Clear the selected place"
                  className="flex h-10 w-10 shrink-0 items-center justify-center text-parchment/80 hover:text-gold-bright"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {selectedShown.length === 0 ? (
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  Nothing is marked here by {shownYear}
                  {category ? " in this theme" : ""}. The first entry dates from {Math.min(...selected.events.map((e) => e.year))}.
                </p>
              ) : (
                <EventList events={selectedShown} />
              )}
            </>
          ) : (
            <>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-gold">
                New on the map, {Math.max(minYear, shownYear - 9)}–{shownYear}
              </p>
              {recent.length === 0 ? (
                <p className="mt-5 text-sm leading-relaxed text-muted">Nothing in the archive is marked in these ten years{category ? " for this theme" : ""}.</p>
              ) : (
                <EventList events={recent} showPlace onPlace={(key) => update({ place: key })} />
              )}
              <p className="mt-6 text-xs leading-relaxed text-dim">Choose a mark on the map to see everything recorded there.</p>
            </>
          )}
        </aside>
      </div>

      {offMap.length > 0 && !category && (
        <div className="mt-10 border-t border-line pt-6">
          <h2 className="eyebrow">Too large for one mark</h2>
          <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {offMap.map((u) => (
              <li key={u.slug} className="text-sm">
                <Link href={`/events/${u.slug}`} className="font-serif text-lg text-parchment hover:text-gold-bright">
                  {u.title}
                </Link>
                <span className="block text-xs text-dim">
                  {u.year} · {u.reason}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function EventList({
  events,
  showPlace,
  onPlace,
}: {
  events: (AtlasEvent & { place?: AtlasPoint })[];
  showPlace?: boolean;
  onPlace?: (key: string) => void;
}) {
  return (
    <ol className="mt-4 divide-y divide-line border-y border-line">
      {events.map((e) => (
        <li key={e.slug} className="py-3.5">
          <Link href={`/events/${e.slug}`} className="group flex items-baseline gap-4">
            <span className="w-11 shrink-0 font-serif text-lg tabular-nums text-gold">{e.year}</span>
            <span className="flex-1 font-serif text-lg leading-snug text-parchment group-hover:text-gold-bright">{e.title}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 self-center text-dim group-hover:text-gold-bright" aria-hidden="true" />
          </Link>
          {showPlace && e.place && onPlace && (
            <button type="button" onClick={() => onPlace(e.place!.key)} className="ml-[3.75rem] mt-1 text-left text-xs text-dim underline-offset-2 hover:text-gold-bright hover:underline">
              {e.place.name}
            </button>
          )}
          {e.area && <p className="ml-[3.75rem] mt-1 text-xs leading-relaxed text-dim">Marked for: {e.area}</p>}
        </li>
      ))}
    </ol>
  );
}
