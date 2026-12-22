import { availableYears, getYear } from "@/lib/content";

/** Static JSON: the context shown beside the Time Navigator, loaded after first paint. */
export const dynamic = "force-static";

export interface YearContext {
  /** World developments (up to three). */
  w: string[];
  /** Nigeria (or the territories that became Nigeria). */
  n: string | null;
  /** Wider Africa. */
  a: string | null;
  /** Technology and science. */
  t: string | null;
}

export function GET() {
  const out: Record<number, YearContext> = {};
  for (const y of availableYears) {
    const e = getYear(y);
    if (!e) continue;
    out[y] = { w: e.world.slice(0, 3), n: e.nigeria[0] ?? null, a: e.africa[0] ?? null, t: e.technology[0] ?? null };
  }
  return Response.json(out, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
