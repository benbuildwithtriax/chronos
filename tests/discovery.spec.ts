import { expect, test } from "@playwright/test";
import { open, watchErrors } from "./helpers";

test.describe("Journeys and connected history", () => {
  test("the journeys index lists every journey and opens one", async ({ page }) => {
    await open(page, "/journeys");
    await expect(page.getByTestId("journey-list").locator("> li")).toHaveCount(7);
    await page.getByRole("link", { name: /Nigeria: the making of a nation/ }).click();
    await expect(page).toHaveURL(/\/journeys\/nigeria-making-of-a-nation$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Nigeria");
  });

  test("a journey shows ordered stops, each with a stated link, and every stop resolves", async ({ page, request }) => {
    await open(page, "/journeys/nigeria-making-of-a-nation");
    const stops = page.getByTestId("journey-stops").locator("> li");
    expect(await stops.count()).toBeGreaterThanOrEqual(12);
    await expect(stops.first()).toContainText("Stop 1");
    const hrefs = await stops.locator("a[href^='/']").evaluateAll((as) => [...new Set(as.map((a) => (a as HTMLAnchorElement).pathname))]);
    const statuses = await Promise.all(hrefs.map(async (href) => `${(await request.get(href)).status()} ${href}`));
    expect(statuses.filter((s) => !s.startsWith("200 "))).toEqual([]);
  });

  test("an event on a journey links to the stops before and after it", async ({ page }) => {
    await open(page, "/events/nigerian-independence");
    const thread = page.getByTestId("journey-thread");
    await expect(thread).toContainText("Nigeria: the making of a nation");
    await expect(thread).toContainText("Before this");
    await expect(thread).toContainText("What followed");
    await thread.getByRole("link", { name: /What followed/ }).first().click();
    await expect(page).not.toHaveURL(/nigerian-independence/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("the homepage features a journey whose stops are links", async ({ page }) => {
    await open(page, "/");
    const section = page.getByTestId("featured-journey");
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole("link", { name: /Begin the journey/ })).toHaveAttribute("href", "/journeys/nigeria-making-of-a-nation");
    expect(await section.locator("ol a").count()).toBeGreaterThan(8);
  });
});

test.describe("Africa through time", () => {
  test("the gallery lists fourteen histories and the modern archive", async ({ page }) => {
    const errors = watchErrors(page);
    await open(page, "/africa");
    await expect(page.getByTestId("civilization-list").locator("> li")).toHaveCount(14);
    await expect(page.getByRole("heading", { name: "Nigeria in the modern archive" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("a history labels certainty, lists sources and credits its image", async ({ page }) => {
    await open(page, "/africa/mali-empire");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Mali");
    await expect(page.getByText(/Established fact/i).first()).toBeVisible();
    await expect(page.getByText(/Disputed/i).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sources for this history" })).toBeVisible();
    await expect(page.getByTestId("page-hero")).toContainText(/CC BY|Public domain|CC0/);
    await expect(page.getByRole("navigation", { name: "More African histories" }).getByRole("link")).toHaveCount(2);
  });

  for (const [slug, heroCredit, figures] of [
    ["ghana-wagadu", /Photo: c\.hug · CC BY-SA 2\.0/, 2],
    ["oyo-empire", /Engraving: Unknown engraver.* · Public domain/, 2],
  ] as const) {
    test(`${slug} has a credited hero image and supporting figures that load`, async ({ page }) => {
      const errors = watchErrors(page);
      await open(page, `/africa/${slug}`);
      const hero = page.getByTestId("page-hero");
      await expect(hero).toContainText(heroCredit);
      await expect(hero.locator("img")).toHaveJSProperty("complete", true);
      expect(await hero.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      const figs = page.getByTestId("civilization-figures").locator("figure");
      await expect(figs).toHaveCount(figures);
      for (const fig of await figs.all()) {
        await fig.scrollIntoViewIfNeeded();
        await expect(fig.locator("figcaption a").first()).toHaveAttribute("href", /commons\.wikimedia\.org|archive\.org/);
        await expect.poll(() => fig.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      }
      expect(errors).toEqual([]);
    });
  }

  test("an unknown history is a real 404", async ({ request }) => {
    expect((await request.get("/africa/atlantis")).status()).toBe(404);
    expect((await request.get("/journeys/nowhere")).status()).toBe(404);
    expect((await request.get("/everyday-life/nothing")).status()).toBe(404);
  });
});

test.describe("Everyday life", () => {
  test("the index lists twelve questions", async ({ page }) => {
    await open(page, "/everyday-life");
    await expect(page.getByTestId("life-list").locator("> li")).toHaveCount(12);
  });

  test("a feature separates fact from general picture and links to its year", async ({ page }) => {
    await open(page, "/everyday-life/lagos-1960");
    await expect(page.getByText(/Established fact/i).first()).toBeVisible();
    await expect(page.getByText(/Interpretation/i).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sources for this feature" })).toBeVisible();
    await page.getByRole("link", { name: "See the world in 1960" }).click();
    await expect(page).toHaveURL(/\/time-machine\/1960$/);
  });
});

test.describe("Time Machine, What If and decades", () => {
  test("a year page shows what technology existed and what was still to come", async ({ page }) => {
    await open(page, "/time-machine/1985");
    const tech = page.getByTestId("tech-then");
    await expect(tech).toContainText("Newest in 1985");
    await expect(tech).toContainText("Still to come");
    await expect(page.getByRole("heading", { name: "Imagine growing up from 1985" })).toBeVisible();
  });

  test("the first and last years of the archive render", async ({ page }) => {
    await open(page, "/time-machine/1900");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("1900");
    await page.goto("/time-machine/2025");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("2025");
  });

  test("a What If page draws the fork and labels speculation", async ({ page }) => {
    await open(page, "/what-if/berlin-conference-never-happens");
    const diagram = page.getByTestId("branch-diagram");
    await expect(diagram).toContainText("Documented history");
    await expect(diagram).toContainText("Point of departure");
    await expect(diagram).toContainText(/Likely|Plausible|Speculative/);
    await expect(page.getByText("From here on, this page describes events that did not happen.")).toBeVisible();
  });

  test("a decade page lets you move through the whole century", async ({ page }) => {
    await open(page, "/decades/1960s");
    const strip = page.getByTestId("decade-strip");
    await expect(strip.getByRole("link")).toHaveCount(13);
    await expect(strip.getByRole("link", { name: "1960s" })).toHaveAttribute("aria-current", "page");
    await strip.getByRole("link", { name: "1970s" }).click();
    await expect(page).toHaveURL(/\/decades\/1970s$/);
  });

  test("On This Day handles 29 February and steps between days", async ({ page }) => {
    await open(page, "/on-this-day/february-29");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/29\s*February/);
    await page.getByRole("link", { name: /1 March/ }).first().click();
    await expect(page).toHaveURL(/\/on-this-day\/march-1$/);
  });
});
