import { buildSearchIndex } from "@/lib/content";

/** Static JSON: the search index, fetched the first time the quick-search panel is opened. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex(), { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
