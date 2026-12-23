/** Site-wide constants. */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  // Provided automatically by Vercel at build time.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "CHRONOS",
  title: "CHRONOS — The Internet Time Machine",
  tagline: "The Internet Time Machine",
  description:
    "An interactive museum of world history. Travel through the decades, explore the events, technology, music and everyday life of each era, and see the world as it was in the year you were born.",
  url: resolveSiteUrl(),
  locale: "en_GB",
  /** First and last years covered by the Personal Time Machine. */
  firstYear: 1900,
  lastYear: 2025,
} as const;

export const primaryNav = [
  { href: "/decades", label: "Decades", description: "Thirteen decades, 1900s to 2020s" },
  { href: "/timeline", label: "Timeline", description: "World events in order" },
  { href: "/atlas", label: "Atlas", description: "History on the map" },
  { href: "/connections", label: "Connections", description: "How one thing led to another" },
  { href: "/technology", label: "Technology", description: "The evolution of machines" },
  { href: "/africa", label: "Africa", description: "Five thousand years, on its own terms" },
  { href: "/what-if", label: "What If?", description: "Alternate histories" },
  { href: "/time-machine", label: "Time Machine", description: "The year you were born" },
] as const;

export const secondaryNav = [
  { href: "/on-this-day", label: "On This Day" },
  { href: "/compare", label: "Compare" },
  { href: "/journeys", label: "Journeys" },
  { href: "/everyday-life", label: "Everyday Life" },
  { href: "/eras", label: "Eras" },
  { href: "/people", label: "People" },
  { href: "/search", label: "Search" },
  { href: "/about", label: "About & Method" },
  { href: "/credits", label: "Image Credits" },
] as const;

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
