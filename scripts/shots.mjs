// Screenshots of a running build, for visual review.
//   node scripts/shots.mjs <outDir> [desktop|mobile] <path> [<path> …]
// Append "@full" to a path to capture the whole page, saved as numbered slices.
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [outDir, mode, ...paths] = process.argv.slice(2);
const base = process.env.BASE_URL ?? "http://localhost:3210";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "msedge" });
const context = await browser.newContext(
  mode === "mobile" ? { ...devices["Pixel 7"] } : { viewport: { width: 1440, height: 900 } },
);
// Skip the opening sequence, as a returning visitor would.
await context.addInitScript(() => {
  try {
    sessionStorage.setItem("chronos-entered", "1");
    localStorage.setItem("chronos-visited", "1");
  } catch {}
});
const page = await context.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()} ${m.text()}`));
page.on("pageerror", (e) => errors.push(`${page.url()} ${e.message}`));

for (const raw of paths) {
  const [path, flag] = raw.split("@");
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "[data-reveal]{opacity:1!important;transform:none!important}.splash-screen{display:none!important}" });
  await page.waitForTimeout(500);
  const stem = `${mode}-${path.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "home"}`;
  if (flag !== "full") {
    await page.screenshot({ path: join(outDir, `${stem}.png`) });
    console.log(`${stem}.png`);
    continue;
  }
  // Scroll through once so lazy images load, then save the page in slices that stay legible.
  const height = await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    return document.body.scrollHeight;
  });
  await page.waitForTimeout(600);
  const width = page.viewportSize().width;
  const slice = mode === "mobile" ? 2400 : 1800;
  for (let y = 0, i = 1; y < height; y += slice, i++) {
    const name = `${stem}-${i}.png`;
    await page.screenshot({ path: join(outDir, name), fullPage: true, clip: { x: 0, y, width, height: Math.min(slice, height - y) } });
    console.log(name);
  }
}
if (errors.length) console.log("ERRORS\n" + errors.join("\n"));
await browser.close();
