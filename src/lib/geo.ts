/**
 * Map geometry for the Atlas. The base map (`public/map/world.svg`) is
 * drawn with the Equal Earth projection by `scripts/build-map.mjs`; `project`
 * here uses the same maths, so a latitude and longitude land on that drawing.
 */
import map from "@/content/world-map.generated.json";

/** The outlines live in a static file so they are cached once and never shipped in JavaScript. */
export const MAP = { width: map.width, height: map.height, source: map.source, land: "/map/world.svg#land", rivers: "/map/world.svg#rivers" };

const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const M = Math.sqrt(3) / 2;

function raw(lat: number, lon: number): [number, number] {
  const phi = (lat * Math.PI) / 180;
  const lam = (lon * Math.PI) / 180;
  const t = Math.asin(M * Math.sin(phi));
  const t2 = t * t;
  const t6 = t2 * t2 * t2;
  return [(lam * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))), t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))];
}

const X_MAX = raw(0, 180)[0];
const Y_MAX = raw(90, 0)[1];
const SCALE = map.width / (2 * X_MAX);

/** Latitude and longitude (degrees) to map coordinates, rounded to a tenth of a unit. */
export function project(lat: number, lon: number): { x: number; y: number } {
  const [x, y] = raw(lat, lon);
  return { x: Math.round((x + X_MAX) * SCALE * 10) / 10, y: Math.round((Y_MAX - y) * SCALE * 10) / 10 };
}

export interface MapView {
  slug: string;
  label: string;
  /** SVG viewBox: x, y, width, height in map units. */
  box: [number, number, number, number];
}

/** Every framing has the same shape as the map's frame, so marks keep one size on screen at any zoom. */
const ASPECT = 16 / 9;

function frame(slug: string, label: string, x: number, y: number, w: number, h: number): MapView {
  const width = Math.max(w, h * ASPECT);
  const height = width / ASPECT;
  const r = (n: number) => Math.round(n * 10) / 10;
  return { slug, label, box: [r(x - (width - w) / 2), r(y - (height - h) / 2), r(width), r(height)] };
}

function view(slug: string, label: string, north: number, south: number, west: number, east: number): MapView {
  const a = project(north, west);
  const b = project(south, east);
  const c = project((north + south) / 2, west);
  const d = project((north + south) / 2, east);
  const x = Math.min(a.x, c.x);
  const right = Math.max(b.x, d.x);
  return frame(slug, label, x, a.y, right - x, b.y - a.y);
}

/** Framings the Atlas can zoom to. */
export const MAP_VIEWS: MapView[] = [
  frame("world", "World", 0, 0, map.width, map.height * 0.86),
  view("africa", "Africa", 39, -37, -22, 56),
  view("europe", "Europe", 64, 33, -14, 48),
  view("americas", "Americas", 58, -40, -130, -32),
  view("asia", "Asia", 58, -12, 40, 150),
];

/** A close, upright framing of the continent for the Africa gallery's own map. */
export const AFRICA_BOX: [number, number, number, number] = (() => {
  const a = project(39, -20);
  const b = project(-36, 53);
  return [Math.floor(a.x), Math.floor(a.y), Math.ceil(b.x - a.x), Math.ceil(b.y - a.y)];
})();
