#!/usr/bin/env node
/**
 * Builds labelled contact sheets of public/archive for editorial review:
 *   node scripts/contact-sheet.mjs <output-dir> [filter-prefix]
 * Editors use these to confirm each caption and alt text matches its photograph.
 */
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [outDir, prefix = ""] = process.argv.slice(2);
if (!outDir) throw new Error("Usage: node scripts/contact-sheet.mjs <output-dir> [prefix]");
await mkdir(outDir, { recursive: true });

const dir = path.join(ROOT, "public/archive");
const files = (await readdir(dir)).filter((f) => f.startsWith(prefix)).sort();
const COLS = 4;
const CELL = 300;
const LABEL = 26;
const PER = 16;

for (let s = 0; s * PER < files.length; s++) {
  const batch = files.slice(s * PER, (s + 1) * PER);
  const rows = Math.ceil(batch.length / COLS);
  const composites = [];
  for (const [i, f] of batch.entries()) {
    const x = (i % COLS) * CELL;
    const y = Math.floor(i / COLS) * (CELL + LABEL);
    const img = await sharp(path.join(dir, f))
      .resize(CELL - 8, CELL - 8, { fit: "contain", background: "#111" })
      .jpeg()
      .toBuffer();
    composites.push({ input: img, left: x + 4, top: y + 4 });
    const name = f.replace(/\.(jpg|png)$/, "").slice(0, 40).replace(/&/g, "&amp;");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CELL}" height="${LABEL}"><text x="6" y="18" font-family="Arial" font-size="13" fill="#fff">${name}</text></svg>`;
    composites.push({ input: Buffer.from(svg), left: x, top: y + CELL });
  }
  const out = path.join(outDir, `sheet-${prefix || "all"}-${String(s + 1).padStart(2, "0")}.jpg`);
  await sharp({ create: { width: COLS * CELL, height: rows * (CELL + LABEL), channels: 3, background: "#111" } })
    .composite(composites)
    .jpeg({ quality: 80 })
    .toFile(out);
  console.log(out);
}
