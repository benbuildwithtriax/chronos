import type { PartialDate } from "./types";

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

export interface DateParts {
  year: number;
  month?: number;
  day?: number;
}

export function parseDate(date: PartialDate): DateParts {
  const [y, m, d] = date.split("-");
  return {
    year: Number(y),
    month: m ? Number(m) : undefined,
    day: d ? Number(d) : undefined,
  };
}

/** "20 July 1969", "July 1969" or "1969", matching the documented precision. */
export function formatDate(date: PartialDate): string {
  const { year, month, day } = parseDate(date);
  if (month && day) return `${day} ${MONTHS[month - 1]} ${year}`;
  if (month) return `${MONTHS[month - 1]} ${year}`;
  return String(year);
}

export function formatDateRange(start: PartialDate, end?: PartialDate): string {
  if (!end) return formatDate(start);
  const a = parseDate(start);
  const b = parseDate(end);
  if (a.year === b.year && a.month && b.month && a.day && b.day) {
    if (a.month === b.month) return `${a.day}–${b.day} ${MONTHS[a.month - 1]} ${a.year}`;
    return `${a.day} ${MONTHS[a.month - 1]} – ${b.day} ${MONTHS[b.month - 1]} ${a.year}`;
  }
  return `${formatDate(start)} – ${formatDate(end)}`;
}

/** Sortable number for a partial date; missing parts sort first within their year/month. */
export function dateSortKey(date: PartialDate): number {
  const { year, month = 0, day = 0 } = parseDate(date);
  return year * 10000 + month * 100 + day;
}

export function decadeSlugOf(year: number): string {
  return `${Math.floor(year / 10) * 10}s`;
}

/** "MM-DD" key for a full date, or undefined when the day is not documented. */
export function monthDayKey(date: PartialDate): string | undefined {
  const { month, day } = parseDate(date);
  if (!month || !day) return undefined;
  return `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** "07-20" → "july-20" (URL slug). */
export function daySlug(key: string): string {
  const [m, d] = key.split("-").map(Number);
  return `${MONTHS[m - 1].toLowerCase()}-${d}`;
}

/** "july-20" → "07-20", or undefined if the slug is not a real calendar day. */
export function keyFromDaySlug(slug: string): string | undefined {
  const match = /^([a-z]+)-(\d{1,2})$/.exec(slug);
  if (!match) return undefined;
  const m = MONTHS.findIndex((name) => name.toLowerCase() === match[1]);
  const d = Number(match[2]);
  if (m < 0 || d < 1 || d > DAYS_IN_MONTH[m]) return undefined;
  return `${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** "07-20" → "20 July" */
export function formatDayKey(key: string): string {
  const [m, d] = key.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

/** Every day of a leap year as "MM-DD", in order. */
export function allDayKeys(): string[] {
  const keys: string[] = [];
  DAYS_IN_MONTH.forEach((count, m) => {
    for (let d = 1; d <= count; d++) {
      keys.push(`${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
    }
  });
  return keys;
}

export function shiftDayKey(key: string, delta: number): string {
  const keys = allDayKeys();
  const i = keys.indexOf(key);
  return keys[(i + delta + keys.length) % keys.length];
}
