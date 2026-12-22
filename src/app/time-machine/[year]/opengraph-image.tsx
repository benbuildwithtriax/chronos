import { getYear } from "@/lib/content";
import { decadeSlugOf } from "@/lib/dates";
import { decadeTheme } from "@/lib/decade-themes";
import { ogCard, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = "The world in a single year — CHRONOS";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return Array.from({ length: site.lastYear - site.firstYear + 1 }, (_, i) => ({ year: String(site.firstYear + i) }));
}

export default async function Image({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  const n = Number(year);
  return ogCard({
    eyebrow: "The world in",
    title: year,
    subtitle: getYear(n)?.world[0],
    accent: decadeTheme(decadeSlugOf(n)).accent,
    big: true,
  });
}
