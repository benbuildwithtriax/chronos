// Builds the Atlas base map from Natural Earth (public domain, naturalearthdata.com).
//   node scripts/build-map.mjs
// Downloads the 1:110m land layer and selected 1:50m rivers, projects them with the Equal Earth
// projection (the same maths as src/lib/geo.ts) and writes the outlines to public/map/world.svg and
// the frame size to src/content/world-map.generated.json. Run it again only to
// change the map; the output is committed.
import { mkdirSync, writeFileSync } from "node:fs";

const SOURCE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson";
const W = 1000;

// Equal Earth projection (Šavrič, Patterson and Jenny, 2018).
const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796;
const M = Math.sqrt(3) / 2;
function raw(lat, lon) {
  const phi = (lat * Math.PI) / 180, lam = (lon * Math.PI) / 180;
  const t = Math.asin(M * Math.sin(phi)), t2 = t * t, t6 = t2 * t2 * t2;
  return [
    (lam * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))),
    t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2)),
  ];
}
const XMAX = raw(0, 180)[0];
const YMAX = raw(90, 0)[1];
const SCALE = W / (2 * XMAX);
const H = Math.round(2 * YMAX * SCALE);
const project = (lat, lon) => {
  const [x, y] = raw(lat, lon);
  return [(x + XMAX) * SCALE, (YMAX - y) * SCALE];
};

const get = async (name) => {
  const r = await fetch(`${SOURCE}/${name}.geojson`);
  if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  return r.json();
};
const fmt = (n) => String(Math.round(n * 10) / 10);

function ring(coords, close) {
  let d = "";
  let last = "";
  for (const [lon, lat] of coords) {
    const [x, y] = project(lat, lon);
    const point = `${fmt(x)} ${fmt(y)}`;
    if (point === last) continue;
    d += (d ? "L" : "M") + point;
    last = point;
  }
  return d + (close ? "Z" : "");
}

const land = await get("ne_110m_land");
let landPath = "";
for (const f of land.features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    // Antarctica is left off: nothing in the archive is plotted there and it distorts the frame.
    if (poly[0].every(([, lat]) => lat < -60)) continue;
    for (const r of poly) landPath += ring(r, true);
  }
}

// The rivers that the Africa histories turn on.
const WANTED = new Set(["Nile", "Niger", "Congo", "Zambezi", "Senegal", "Benue", "Orange", "Limpopo"]);
const rivers = await get("ne_50m_rivers_lake_centerlines");
let riverPath = "";
const found = new Set();
for (const f of rivers.features) {
  const name = f.properties.name ?? f.properties.name_en;
  if (!WANTED.has(name)) continue;
  found.add(name);
  const lines = f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const l of lines) riverPath += ring(l, false);
}

const source = "Natural Earth 1:110m land and 1:50m rivers (public domain), Equal Earth projection";
// The outlines are a static file, referenced with <use>, so they are cached once and never shipped in JavaScript.
mkdirSync(new URL("../public/map/", import.meta.url), { recursive: true });
writeFileSync(
  new URL("../public/map/world.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><!-- ${source} --><path id="land" d="${landPath}"/><path id="rivers" fill="none" d="${riverPath}"/></svg>\n`,
);
writeFileSync(
  new URL("../src/content/world-map.generated.json", import.meta.url),
  JSON.stringify({ source, width: W, height: H, rivers: [...found].sort() }, null, 2) + "\n",
);
console.log(`map ${W}×${H}; land ${(landPath.length / 1024).toFixed(1)} KB; rivers ${(riverPath.length / 1024).toFixed(1)} KB: ${[...found].join(", ")}`);
