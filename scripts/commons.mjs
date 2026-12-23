#!/usr/bin/env node
/**
 * Wikimedia Commons image pipeline for CHRONOS.
 *
 *   node scripts/commons.mjs search "query one" "query two"
 *       Lists candidate files with their licences (for editors choosing images).
 *
 *   node scripts/commons.mjs fetch [--force]
 *       Reads scripts/image-manifest.json, verifies each file's licence with the
 *       Commons API, downloads a web-sized copy into public/archive/ and writes
 *       src/content/images.generated.json with credit and licence metadata.
 *
 * Only public-domain and free-licence (CC0 / CC BY / CC BY-SA) files are accepted.
 * Credits are taken from the archive's own metadata, never written by hand.
 *
 * The one exception is a manifest entry with a "direct" block, for a
 * public-domain work scanned by another archive (for example a plate in a
 * nineteenth-century book at the Internet Archive) where Commons holds no
 * usable copy. Its credit, licence and source are recorded in the manifest
 * together with the basis on which the public-domain status was established.
 *
 * Optional manifest fields, carried into the generated record:
 *   subject   the historical subject the image stands for
 *   kind      what the image is, shown before the credit ("Map", "Engraving"); default "Photo"
 *   crop      { left, top, width, height } in source pixels, applied before resizing
 */
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const API = "https://commons.wikimedia.org/w/api.php";
const UA = "history-education-site-image-pipeline/1.0 (static site build; contact via repository)";
const WIDTH = 1280;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: "json", formatversion: "2", ...params })}`;
  for (let attempt = 0; attempt < 6; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers: { "User-Agent": UA } });
    } catch {
      await sleep(4000 * (attempt + 1));
      continue;
    }
    if (res.ok) {
      const json = await res.json();
      if (json.error?.code?.includes("too-busy")) {
        await sleep(8000 * (attempt + 1));
        continue;
      }
      if (json.error) throw new Error(`Commons API error: ${json.error.code} ${json.error.info}`);
      return json;
    }
    if (res.status === 429 || res.status >= 500) {
      const wait = Number(res.headers.get("retry-after")) || 5 * (attempt + 1);
      await sleep(wait * 1000);
      continue;
    }
    throw new Error(`Commons API ${res.status} for ${url}`);
  }
  throw new Error(`Commons API kept failing for ${url}`);
}

const strip = (html = "") =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function licenceOf(meta) {
  const short = strip(meta.LicenseShortName?.value ?? "");
  const url = meta.LicenseUrl?.value;
  const s = short.toLowerCase();
  const free =
    s.includes("public domain") ||
    s.startsWith("pd") ||
    s.includes("cc0") ||
    s.startsWith("cc by") ||
    s.includes("no restrictions") ||
    s.includes("ogl") ||
    s.includes("gfdl") ||
    s.includes("attribution");
  const nonFree = s.includes("nc") || s.includes("nd") || s.includes("fair use");
  return { short: short || "Unknown", url, ok: free && !/\b(nc|nd)\b/.test(s) && !nonFree };
}

/** Runs a query to completion, merging continued batches of page properties. */
async function apiAll(params) {
  const pages = new Map();
  let cont = {};
  for (let i = 0; i < 10; i++) {
    const data = await api({ ...params, ...cont });
    for (const p of data.query?.pages ?? []) {
      const prev = pages.get(p.title) ?? {};
      pages.set(p.title, { ...prev, ...p, imageinfo: p.imageinfo ?? prev.imageinfo });
    }
    if (!data.continue || data.batchcomplete) break;
    cont = data.continue;
  }
  return { query: { pages: [...pages.values()] } };
}

async function search(queries) {
  for (const q of queries) {
    let data;
    try {
      data = await apiAll({
      action: "query",
      generator: "search",
      gsrnamespace: "6",
      gsrsearch: `${q} filetype:bitmap`,
      gsrlimit: "8",
      prop: "imageinfo",
      iiprop: "size|extmetadata",
      iiextmetadatafilter: "LicenseShortName|Artist|DateTimeOriginal",
      });
    } catch (err) {
      console.log(`\n## ${q}\nFAILED ${err.message}`);
      continue;
    }
    console.log(`\n## ${q}`);
    const pages = (data.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
    for (const p of pages) {
      const ii = p.imageinfo?.[0];
      if (!ii) continue;
      const lic = licenceOf(ii.extmetadata ?? {});
      const date = strip(ii.extmetadata?.DateTimeOriginal?.value ?? "").slice(0, 24);
      console.log(
        `${lic.ok ? "OK " : "NO "} ${p.title.replace(/^File:/, "")} | ${ii.width}x${ii.height} | ${lic.short} | ${strip(ii.extmetadata?.Artist?.value ?? "").slice(0, 40)} | ${date}`,
      );
    }
    await sleep(2500);
  }
}

function printPages(pages) {
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (!ii) continue;
    const lic = licenceOf(ii.extmetadata ?? {});
    const date = strip(ii.extmetadata?.DateTimeOriginal?.value ?? "").slice(0, 24);
    console.log(
      `${lic.ok ? "OK " : "NO "} ${p.title.replace(/^File:/, "")} | ${ii.width}x${ii.height} | ${lic.short} | ${strip(ii.extmetadata?.Artist?.value ?? "").slice(0, 40)} | ${date}`,
    );
  }
}

/** Lists files in Commons categories (does not use the search backend). */
async function category(names) {
  for (const name of names) {
    console.log(`\n## Category:${name}`);
    try {
      const data = await apiAll({
        action: "query",
        generator: "categorymembers",
        gcmtitle: `Category:${name}`,
        gcmtype: "file",
        gcmlimit: "30",
        prop: "imageinfo",
        iiprop: "size|extmetadata",
        iiextmetadatafilter: "LicenseShortName|Artist|DateTimeOriginal",
      });
      printPages(data.query.pages.filter((p) => /\.(jpe?g|png|tiff?)$/i.test(p.title)));
    } catch (err) {
      console.log(`FAILED ${err.message}`);
    }
    await sleep(600);
  }
}

/** Checks named files exist and reports their licences. */
async function check(files) {
  for (let i = 0; i < files.length; i += 20) {
    const batch = files.slice(i, i + 20);
    const data = await apiAll({
      action: "query",
      titles: batch.map((f) => `File:${f}`).join("|"),
      prop: "imageinfo",
      iiprop: "size|extmetadata",
      iiextmetadatafilter: "LicenseShortName|Artist|DateTimeOriginal",
    });
    printPages(data.query.pages);
    for (const p of data.query.pages) if (!p.imageinfo) console.log(`MISSING ${p.title}`);
    await sleep(600);
  }
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

/** Plain-text attribution line satisfying CC BY / BY-SA notice requirements. */
function attributionOf(title, img) {
  const by = img.credit && img.credit !== "Unknown author" ? ` by ${img.credit}` : "";
  return `“${title}”${by}. ${img.license}${img.licenseUrl ? ` (${img.licenseUrl})` : ""}. Source: ${img.sourceUrl}. ${img.modifications}`;
}

function modificationsOf(entry, extra = []) {
  const steps = [
    ...extra,
    ...(entry.direct?.rotate ? ["rotated upright"] : []),
    ...(entry.crop || entry.direct?.crop ? ["cropped"] : []),
    `resized to at most ${WIDTH} px wide`,
    "re-encoded as JPEG",
  ];
  const text = steps.join(", ");
  return `${text[0].toUpperCase()}${text.slice(1)}; darkened where used behind page headers.`;
}

/** Fields every record carries, whether freshly fetched or reused. */
function recordOf(entry, base) {
  const img = {
    ...base,
    alt: entry.alt,
    caption: entry.caption,
    title: entry.direct?.title ?? entry.file.replace(/\.[a-z]+$/i, ""),
    ...(entry.subject ? { subject: entry.subject } : {}),
    ...(entry.kind ? { kind: entry.kind } : {}),
  };
  if (!entry.kind) delete img.kind;
  if (!entry.subject) delete img.subject;
  img.modifications = modificationsOf(entry, base.rendered ? ["rendered from the vector original"] : []);
  img.attribution = attributionOf(img.title, img);
  return img;
}

/** Changes whenever an entry's crop or direct source changes, so the copy is rebuilt. */
const cropKey = (entry) =>
  createHash("sha1").update(JSON.stringify([entry.crop ?? null, entry.direct ?? null])).digest("hex").slice(0, 10);

async function fetchAll(force) {
  const manifest = JSON.parse(await readFile(path.join(ROOT, "scripts/image-manifest.json"), "utf8"));
  const outDir = path.join(ROOT, "public/archive");
  await mkdir(outDir, { recursive: true });
  const outFile = path.join(ROOT, "src/content/images.generated.json");
  const previous = (await exists(outFile)) ? JSON.parse(await readFile(outFile, "utf8")) : {};
  const result = {};
  const problems = [];

  for (const entry of manifest) {
    const { key, file } = entry;
    const fileName = `${key.replace(/[^a-z0-9-]/gi, "-")}.jpg`;
    const dest = path.join(outDir, fileName);
    if (!force && previous[key]?.file === file && (previous[key].cropKey ?? cropKey({})) === cropKey(entry) && (await exists(dest))) {
      result[key] = recordOf(entry, previous[key]);
      continue;
    }
    try {
      let meta, lic, src, descriptionUrl, candidates, rendered = false;
      if (entry.direct) {
        // Public-domain scan held outside Commons; provenance is in the manifest.
        const d = entry.direct;
        if (!d.url || !d.credit || !d.license || !d.sourceUrl || !d.basis) {
          problems.push(`${key}: direct entry needs url, credit, license, sourceUrl and basis`);
          continue;
        }
        lic = licenceOf({ LicenseShortName: { value: d.license }, LicenseUrl: { value: d.licenseUrl } });
        if (!lic.ok) {
          problems.push(`${key}: licence not accepted (${lic.short})`);
          continue;
        }
        meta = { Artist: { value: d.credit } };
        src = d.url;
        candidates = [d.url];
        descriptionUrl = d.sourceUrl;
      } else {
      const data = await api({
        action: "query",
        titles: `File:${file}`,
        prop: "imageinfo",
        iiprop: "url|size|extmetadata|mime",
        iiurlwidth: String(WIDTH),
      });
      const page = data.query?.pages?.[0];
      const ii = page?.imageinfo?.[0];
      if (!ii) {
        problems.push(`${key}: file not found — ${file}`);
        continue;
      }
      meta = ii.extmetadata ?? {};
      lic = licenceOf(meta);
      if (!lic.ok) {
        problems.push(`${key}: licence not accepted (${lic.short}) — ${file}`);
        continue;
      }
      // Non-JPEG originals (PNG, TIFF) are served by Commons as rendered thumbnails.
      src = ii.thumburl ?? ii.url;
      rendered = /svg/i.test(ii.mime ?? "");
      descriptionUrl = ii.descriptionurl;
      // Commons throttles hot-linked originals hard. When the original is the
      // only candidate (it is narrower than WIDTH), fall back to standard thumbnail sizes.
      candidates = [src];
      const base = ii.url.split("?")[0];
      const name = base.split("/").pop();
      for (const w of [960, 500, 330]) {
        if (!rendered && ii.width > w) candidates.push(`${base.replace("/commons/", "/commons/thumb/")}/${w}px-${name}`);
      }
      }
      let res;
      outer: for (const candidate of candidates) {
        for (let attempt = 0; attempt < 3; attempt++) {
          res = await fetch(candidate, { headers: { "User-Agent": UA } });
          if (res.ok) break outer;
          if (res.status !== 429 && res.status < 500) break;
          await sleep(5000 * (attempt + 1));
        }
      }
      if (!res.ok) {
        problems.push(`${key}: download failed ${res.status} — ${src}`);
        continue;
      }
      // Normalise every image to a web-sized progressive JPEG. Transparent
      // product shots are laid on a pale museum-card ground.
      let pipeline = sharp(Buffer.from(await res.arrayBuffer()));
      pipeline = entry.direct?.rotate ? pipeline.rotate(entry.direct.rotate) : pipeline.rotate();
      const crop = entry.crop ?? entry.direct?.crop;
      // A crop follows the rotation, so it needs the rotated pixels first.
      if (crop) pipeline = sharp(await pipeline.toBuffer()).extract(crop);
      const { data: buf, info } = await pipeline
        .resize({ width: WIDTH, height: 1600, fit: "inside", withoutEnlargement: true })
        .flatten({ background: "#e4dfd3" })
        .jpeg({ quality: 80, mozjpeg: true })
        .toBuffer({ resolveWithObject: true });
      const finalName = fileName;
      await writeFile(path.join(outDir, finalName), buf);
      const width = info.width;
      const height = info.height;
      let credit = strip(meta.Artist?.value ?? "") || strip(meta.Credit?.value ?? "") || "Unknown author";
      // Commons repeats the placeholder in a hidden element; show it once.
      credit = credit.replace(/^(Unknown author)(\s+\1)+$/i, "$1");
      if (credit.length > 110) credit = `${credit.slice(0, 107).trimEnd()}…`;
      result[key] = recordOf(entry, {
        file,
        src: `/archive/${finalName}`,
        width,
        height,
        credit,
        license: lic.short,
        ...(lic.url ? { licenseUrl: lic.url } : {}),
        sourceUrl: descriptionUrl,
        ...(entry.direct ? { basis: entry.direct.basis } : {}),
        ...(entry.crop || entry.direct ? { cropKey: cropKey(entry) } : {}),
        ...(rendered ? { rendered: true } : {}),
      });
      console.log(`ok   ${key} (${lic.short}; ${Math.round(buf.length / 1024)} KB)`);
      await sleep(400);
    } catch (err) {
      problems.push(`${key}: ${err.message}`);
    }
  }

  await writeFile(outFile, `${JSON.stringify(result, null, 2)}\n`);
  console.log(`\n${Object.keys(result).length} images in manifest output.`);
  if (problems.length) {
    console.log(`\n${problems.length} problem(s):`);
    for (const p of problems) console.log(` - ${p}`);
    process.exitCode = 1;
  }
}

const [mode, ...rest] = process.argv.slice(2);
if (mode === "search") await search(rest);
else if (mode === "category") await category(rest);
else if (mode === "check") await check(rest);
else if (mode === "fetch") await fetchAll(rest.includes("--force"));
else console.log("Usage: node scripts/commons.mjs search <query…> | fetch [--force]");
