"use client";

import { ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** Compact calendar entry sent to the browser: year, title, kind, link, and text. */
export interface CompactEntry {
  y: number;
  t: string;
  k: string;
  h?: string;
  x?: string;
}
export type CompactCalendar = Record<string, CompactEntry[]>;

const slugOf = (m: number, d: number) => `${MONTHS[m].toLowerCase()}-${d}`;
const keyOf = (m: number, d: number) => `${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const subscribe = () => () => {};
/** Today's month and day in the visitor's own time zone; null while rendering on the server. */
function useToday(): { m: number; d: number } | null {
  const stamp = useSyncExternalStore(
    subscribe,
    () => {
      const now = new Date();
      return `${now.getMonth()}-${now.getDate()}`;
    },
    () => null,
  );
  if (!stamp) return null;
  const [m, d] = stamp.split("-").map(Number);
  return { m, d };
}

const kindLabel: Record<string, string> = {
  event: "Event",
  birth: "Born",
  death: "Died",
  culture: "Culture",
  technology: "Technology",
  science: "Science",
};

/** The homepage's daily discovery: what the archive holds for today's date. */
export function TodayInHistory({ calendar, variant = "home" }: { calendar: CompactCalendar; variant?: "home" | "page" }) {
  const today = useToday();

  if (!today) {
    return (
      <div className="min-h-[22rem] border-y border-line-strong py-10" aria-busy="true">
        <p className="eyebrow">Today in history</p>
        <p className="mt-6 font-serif text-3xl text-muted">Consulting the calendar…</p>
      </div>
    );
  }

  const { m, d } = today;
  const key = keyOf(m, d);
  const entries = calendar[key] ?? [];

  // When the archive holds nothing for today, look forward for the next day that has entries.
  let fallback: { m: number; d: number; entries: CompactEntry[] } | undefined;
  if (!entries.length) {
    let fm = m;
    let fd = d;
    for (let i = 0; i < 366; i++) {
      fd++;
      if (fd > DAYS[fm]) {
        fd = 1;
        fm = (fm + 1) % 12;
      }
      const list = calendar[keyOf(fm, fd)];
      if (list?.length) {
        fallback = { m: fm, d: fd, entries: list };
        break;
      }
    }
  }

  const shown = entries.length ? entries : (fallback?.entries ?? []);
  const shownM = entries.length ? m : (fallback?.m ?? m);
  const shownD = entries.length ? d : (fallback?.d ?? d);
  const lead = shown[0];
  const rest = shown.slice(1, variant === "home" ? 4 : 8);

  return (
    <div className="grid gap-x-14 gap-y-10 border-y border-line-strong py-10 md:py-14 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
      <div className="flex flex-col justify-between">
        <div>
          <p className="eyebrow flex items-center gap-2">
            <CalendarDays className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {entries.length ? "Today in history" : "Next in the calendar"}
          </p>
          <p className="display mt-6 text-[7rem] leading-[0.8] text-gold md:text-[9rem]">{shownD}</p>
          <p className="display mt-3 text-4xl text-parchment">{MONTHS[shownM]}</p>
          {!entries.length && (
            <p className="mt-5 text-sm leading-relaxed text-muted">
              The archive holds no securely dated entry for {d} {MONTHS[m]}. We would rather show nothing than guess. This is
              the next date it does hold.
            </p>
          )}
        </div>
        <Link href={`/on-this-day/${slugOf(shownM, shownD)}`} className="btn btn-ghost mt-10 self-start">
          Open this day <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="lg:border-l lg:border-line lg:pl-14">
        {lead && (
          <article>
            <p className="text-xs uppercase tracking-[0.18em] text-copper-bright">
              {lead.y} · {kindLabel[lead.k] ?? "Event"}
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-parchment md:text-4xl">
              {lead.h ? (
                <Link href={lead.h} className="hover:text-gold-bright">
                  {lead.t}
                </Link>
              ) : (
                lead.t
              )}
            </h3>
            {lead.x && <p className="mt-4 max-w-[60ch] leading-relaxed text-parchment/75">{lead.x}</p>}
          </article>
        )}
        {rest.length > 0 && (
          <ul className="mt-8 divide-y divide-line border-t border-line">
            {rest.map((e) => (
              <li key={`${e.y}-${e.t}`} className="flex items-baseline gap-5 py-4">
                <span className="w-12 shrink-0 font-serif text-xl text-gold">{e.y}</span>
                <span className="flex-1 text-parchment/90">
                  {e.h ? (
                    <Link href={e.h} className="hover:text-gold-bright">
                      {e.t}
                    </Link>
                  ) : (
                    e.t
                  )}
                </span>
                <span className="hidden text-xs uppercase tracking-[0.16em] text-dim sm:block">{kindLabel[e.k] ?? "Event"}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/** Month and day selectors that open the page for any date. */
export function DayPicker({ month, day }: { month?: number; day?: number }) {
  const router = useRouter();
  const today = useToday();
  const [m, setM] = useState<number | undefined>(month);
  const [d, setD] = useState<number | undefined>(day);
  const monthId = useId();
  const dayId = useId();

  // With no date supplied (the index page), fall back to today's date once it is known.
  const mm = m ?? today?.m ?? 0;
  const dd = Math.min(d ?? today?.d ?? 1, DAYS[mm]);
  const selectClass =
    "appearance-none border-0 border-b border-line-strong bg-transparent px-0 py-2.5 pr-9 font-serif text-2xl text-parchment focus-visible:border-gold";

  return (
    <form
      className="flex flex-wrap items-end gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/on-this-day/${slugOf(mm, dd)}`);
      }}
    >
      <div>
        <label htmlFor={dayId} className="block text-[0.68rem] uppercase tracking-[0.18em] text-dim">
          Day
        </label>
        <select id={dayId} value={dd} onChange={(e) => setD(Number(e.target.value))} className={`mt-2 ${selectClass}`}>
          {Array.from({ length: DAYS[mm] }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={monthId} className="block text-[0.68rem] uppercase tracking-[0.18em] text-dim">
          Month
        </label>
        <select id={monthId} value={mm} onChange={(e) => setM(Number(e.target.value))} className={`mt-2 ${selectClass}`}>
          {MONTHS.map((name, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn-primary">
        Go to date
      </button>
      {today && (
        <Link href={`/on-this-day/${slugOf(today.m, today.d)}`} className="btn btn-ghost">
          Today
        </Link>
      )}
    </form>
  );
}
