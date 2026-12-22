import { expect, test } from "@playwright/test";
import { open } from "./helpers";

const shown = async (page: import("@playwright/test").Page) => Number((await page.getByText(/^Showing/).innerText()).match(/Showing (\d+)/)![1]);

test.describe("Timeline", () => {
  test("category, Nigerian history and landmark filters narrow the list", async ({ page }) => {
    await open(page, "/timeline");
    const all = await shown(page);
    await page.getByRole("button", { name: /^Space exploration/ }).click();
    await expect.poll(() => shown(page)).toBeLessThan(all);
    await expect(page).toHaveURL(/category=space/);
    await page.getByRole("button", { name: /Clear filters/ }).first().click();
    await expect.poll(() => shown(page)).toBe(all);
    await page.getByRole("button", { name: /^Nigerian history/ }).click();
    await expect.poll(() => shown(page)).toBeLessThan(all);
    const nigeria = await shown(page);
    expect(nigeria).toBeGreaterThan(10);
    await page.getByRole("button", { name: /Landmarks only/ }).click();
    await expect.poll(() => shown(page)).toBeLessThan(nigeria);
  });

  test("region and decade filters work together", async ({ page }) => {
    await open(page, "/timeline");
    await page.getByTestId("tl-region").selectOption("africa");
    await page.getByTestId("tl-decade").selectOption("1960");
    await expect(page).toHaveURL(/region=africa/);
    await expect(page).toHaveURL(/decade=1960/);
    await expect(page.getByRole("heading", { name: "1960s", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "1970s", exact: true })).toHaveCount(0);
    await expect(page.locator("h3").first()).toBeVisible();
  });

  test("text search filters events", async ({ page }) => {
    await open(page, "/timeline");
    await page.getByLabel("Search the timeline").fill("Apollo");
    await expect.poll(() => shown(page)).toBeLessThan(5);
    await expect(page.locator("h3").first()).toContainText("Apollo");
  });

  test("zoom levels change the grouping", async ({ page }) => {
    await open(page, "/timeline");
    await expect(page.getByTestId("tl-view-decade")).toBeVisible();
    await page.getByRole("button", { name: "Century", exact: true }).click();
    await expect(page.getByTestId("tl-view-century")).toBeVisible();
    await expect(page).toHaveURL(/zoom=century/);
    await page.getByRole("button", { name: "Year", exact: true }).click();
    await expect(page.getByTestId("tl-view-year")).toBeVisible();
    await expect(page.getByRole("heading", { name: "1960", exact: true })).toBeVisible();
  });

  test("go to year moves to the first event of that year, and rejects bad input", async ({ page }) => {
    await open(page, "/timeline");
    await page.getByLabel("Go to year").fill("19");
    await page.getByRole("button", { name: "Go", exact: true }).click();
    await expect(page.getByText("Enter a four-digit year.")).toBeVisible();
    await page.getByLabel("Go to year").fill("1969");
    await page.getByRole("button", { name: "Go", exact: true }).click();
    await expect(page.getByRole("link", { name: /Apollo 11/ }).first()).toBeInViewport();
  });

  test("a filtered view survives direct navigation and refresh", async ({ page }) => {
    await open(page, "/timeline?category=medicine&region=africa&zoom=year&q=ebola");
    const n = await shown(page);
    expect(n).toBeGreaterThan(0);
    await expect(page.getByRole("button", { name: /^Medicine/ })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByLabel("Search the timeline")).toHaveValue("ebola");
    await page.reload();
    await expect.poll(() => shown(page)).toBe(n);
    await expect(page.getByTestId("tl-view-year")).toBeVisible();
  });

  test("an impossible combination shows the empty state", async ({ page }) => {
    await open(page, "/timeline?q=zzqqxx");
    await expect(page.getByText("No events match these filters.")).toBeVisible();
  });
});
