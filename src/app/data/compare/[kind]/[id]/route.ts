import { allCompareParams, compareKinds, compareProfile, type CompareKind } from "@/lib/compare";

/**
 * Static JSON: one period's profile for the compare tool. The page fetches
 * the two it needs, so no visitor downloads all 126 years to compare two.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return allCompareParams();
}

export async function GET(_request: Request, { params }: RouteContext<"/data/compare/[kind]/[id]">) {
  const { kind, id } = await params;
  const profile = compareKinds.includes(kind as CompareKind) ? compareProfile(kind as CompareKind, id) : undefined;
  if (!profile) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(profile, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
