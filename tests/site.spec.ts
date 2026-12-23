import { expect, test } from "@playwright/test";
import { open, watchErrors } from "./helpers";

const ROUTES = [
  "/",
  "/decades",
  "/decades/1960s",
  "/timeline",
  "/atlas",
  "/connections",
  "/compare",
  "/events/nigerian-independence",
  "/events/nigerian-oil-boom",
  "/technology",
  "/technology/mobile-phones",
  "/africa",
  "/africa/benin-kingdom",
  "/everyday-life",
  "/everyday-life/communication-before-mobile-phones",
  "/journeys",
  "/journeys/the-connected-world",
  "/on-this-day",
  "/what-if",
  "/time-machine",
  "/time-machine/1960",
  "/people",
  "/eras",
  "/search",
  "/about",
  "/credits",
];

for (const route of ROUTES) {
  test(`${route} loads cleanly: one h1, no errors, no overflow, no broken images`, async ({ page }) => {
    const errors = watchErrors(page);
    const failed: string[] = [];
    page.on("response", (r) => {
      if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
    });
    await open(page, route);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/.+/);
    expect(await page.locator('meta[name="description"]').getAttribute("content")).toBeTruthy();
    // Scroll the whole page so lazy images load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    await page.waitForTimeout(600);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(1);
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
    expect(broken).toEqual([]);
    const noAlt = await page.evaluate(() => [...document.images].filter((i) => !i.hasAttribute("alt")).length);
    expect(noAlt).toBe(0);
    expect(failed).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("the sitemap lists the new sections and robots allows crawling", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/atlas", "/connections", "/africa/mali-empire", "/journeys/nigeria-making-of-a-nation", "/everyday-life/lagos-1960", "/events/nigerian-oil-boom"]) expect(xml).toContain(path);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Allow: \//);
});

test("every internal link on the homepage resolves", async ({ page, request }) => {
  await open(page, "/");
  const hrefs = await page.evaluate(() => [...new Set([...document.querySelectorAll("a[href^='/']")].map((a) => (a as HTMLAnchorElement).pathname))]);
  expect(hrefs.length).toBeGreaterThan(60);
  test.setTimeout(180_000);
  const bad: string[] = [];
  for (let i = 0; i < hrefs.length; i += 8) {
    await Promise.all(
      hrefs.slice(i, i + 8).map(async (href) => {
        const status = (await request.get(href)).status();
        if (status !== 200) bad.push(`${status} ${href}`);
      }),
    );
  }
  expect(bad).toEqual([]);
});

test("keyboard users can skip to the content and reach the navigator", async ({ page }) => {
  await open(page, "/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Skip to/ })).toBeFocused();
});

test("the mobile menu reaches the new sections", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile layout only");
  await open(page, "/");
  await page.getByRole("button", { name: /menu/i }).first().click();
  await page.getByRole("link", { name: /^Africa/ }).first().click();
  await expect(page).toHaveURL(/\/africa$/);
});
