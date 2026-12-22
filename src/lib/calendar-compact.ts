import type { CompactCalendar } from "@/components/on-this-day";
import { calendar } from "./content";

/** The calendar trimmed for the browser: a few entries per day, text for the first only. */
export function compactCalendar(perDay = 5): CompactCalendar {
  const out: CompactCalendar = {};
  for (const [key, entries] of calendar) {
    // Lead with entries that have a full article, then the rest, oldest first.
    const ordered = [...entries].sort((a, b) => Number(Boolean(b.href)) - Number(Boolean(a.href)) || a.year - b.year);
    out[key] = ordered.slice(0, perDay).map((e, i) => ({
      y: e.year,
      t: e.title,
      k: e.kind,
      ...(e.href ? { h: e.href } : {}),
      ...(i === 0 ? { x: e.text } : {}),
    }));
  }
  return out;
}
