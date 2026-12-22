#!/usr/bin/env node
/**
 * Checks every reference URL in src/content.
 *
 *   node scripts/check-links.mjs            # report only
 *
 * Exit code 1 when any URL is definitely dead (404/410 or DNS failure).
 * Sites that refuse automated requests (401/403/405/406/429) are listed
 * separately as "blocked": they need a human to open them in a browser.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (entry.name.endsWith(".ts")) out.push(p);
  }
  return out;
}

const urls = new Map(); // url -> files
for (const file of await walk(path.join(ROOT, "src/content"))) {
  const text = await readFile(file, "utf8");
  for (const m of text.matchAll(/url:\s*"([^"]+)"/g)) {
    const list = urls.get(m[1]) ?? [];
    list.push(path.relative(ROOT, file));
    urls.set(m[1], list);
  }
}

async function check(url) {
  for (const method of ["GET"]) {
    try {
      const res = await fetch(url, {
        method,
        redirect: "follow",
        headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml,*/*;q=0.8", "Accept-Language": "en-GB,en;q=0.9" },
        signal: AbortSignal.timeout(25000),
      });
      await res.body?.cancel();
      return res.status;
    } catch (err) {
      return `ERR ${err.cause?.code ?? err.name}`;
    }
  }
}

const list = [...urls.keys()];
const results = new Map();
let next = 0;
const perHost = new Map();
async function worker() {
  while (next < list.length) {
    const url = list[next++];
    const host = new URL(url).host;
    // Be polite: space out requests to the same host.
    const wait = Math.max(0, (perHost.get(host) ?? 0) - Date.now());
    perHost.set(host, Date.now() + wait + 1200);
    if (wait) await new Promise((r) => setTimeout(r, wait));
    results.set(url, await check(url));
  }
}
await Promise.all(Array.from({ length: 8 }, worker));

const dead = [];
const blocked = [];
const other = [];
for (const [url, status] of results) {
  if (status === 200) continue;
  if (status === 404 || status === 410 || String(status).includes("ENOTFOUND")) dead.push([url, status]);
  else if ([401, 403, 405, 406, 429, 202].includes(status)) blocked.push([url, status]);
  else other.push([url, status]);
}

const show = (title, rows) => {
  if (!rows.length) return;
  console.log(`\n${title} (${rows.length})`);
  for (const [url, status] of rows) console.log(`  ${status}  ${url}  ← ${[...new Set(urls.get(url))].join(", ")}`);
};
console.log(`${list.length} unique URLs checked; ${list.length - dead.length - blocked.length - other.length} returned 200.`);
show("DEAD", dead);
show("OTHER (timeouts, server errors)", other);
show("BLOCKED to scripts (verify by hand)", blocked);
process.exitCode = dead.length ? 1 : 0;
