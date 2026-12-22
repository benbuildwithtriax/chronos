import { expect, test } from "@playwright/test";
import { open } from "./helpers";

const year = (page: import("@playwright/test").Page) => page.getByTestId("navigator-year");

test.describe("Time Navigator", () => {
  test.beforeEach(async ({ page }) => {
    await open(page, "/");
    await expect(year(page)).toHaveText("1960");
  });

  test("steps forward and back one year", async ({ page }) => {
    await page.getByTestId("navigator-next").click();
    await expect(year(page)).toHaveText("1961");
    await page.getByTestId("navigator-prev").click();
    await page.getByTestId("navigator-prev").click();
    await expect(year(page)).toHaveText("1959");
  });

  test("keyboard: arrows move a year, Page keys a decade, Home and End reach the limits", async ({ page }) => {
    const dial = page.getByTestId("navigator-dial");
    await dial.focus();
    await page.keyboard.press("ArrowRight");
    await expect(year(page)).toHaveText("1961");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(year(page)).toHaveText("1959");
    await page.keyboard.press("PageUp");
    await expect(year(page)).toHaveText("1969");
    await page.keyboard.press("PageDown");
    await page.keyboard.press("PageDown");
    await expect(year(page)).toHaveText("1949");
    await page.keyboard.press("Home");
    await expect(year(page)).toHaveText("1900");
    await expect(dial).toHaveAttribute("aria-valuenow", "1900");
    await page.keyboard.press("End");
    await expect(year(page)).toHaveText("2025");
  });

  test("boundaries: cannot travel before the first or after the last year", async ({ page }) => {
    const dial = page.getByTestId("navigator-dial");
    await dial.focus();
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowLeft");
    await expect(year(page)).toHaveText("1900");
    await expect(page.getByTestId("navigator-prev")).toBeDisabled();
    await expect(page.getByTestId("navigator-back")).toBeDisabled();
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowRight");
    await expect(year(page)).toHaveText("2025");
    await expect(page.getByTestId("navigator-next")).toBeDisabled();
    await expect(page.getByTestId("navigator-forward")).toBeDisabled();
  });

  test("counts forwards continuously, pauses and resumes", async ({ page }) => {
    await page.getByTestId("navigator-forward").click();
    await expect.poll(async () => Number(await year(page).textContent()), { timeout: 5000 }).toBeGreaterThan(1962);
    await page.getByTestId("navigator-toggle").click(); // pause
    const paused = await year(page).textContent();
    await page.waitForTimeout(900);
    await expect(year(page)).toHaveText(paused!);
    await page.getByTestId("navigator-toggle").click(); // resume
    await expect.poll(async () => Number(await year(page).textContent()), { timeout: 5000 }).toBeGreaterThan(Number(paused));
  });

  test("counts backwards and stops at the first year", async ({ page }) => {
    await page.getByTestId("navigator-dial").focus();
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.getByTestId("navigator-back").click();
    await expect(year(page)).toHaveText("1900", { timeout: 6000 });
    await expect(page.getByTestId("navigator-toggle")).toContainText(/Resume|Travel/);
  });

  test("speed control changes the rate of travel", async ({ page }) => {
    const speed = page.getByTestId("navigator-speed");
    await expect(speed).toContainText("Steady");
    await speed.click();
    await expect(speed).toContainText("Fast");
    await page.getByTestId("navigator-forward").click();
    await page.waitForTimeout(1500);
    await page.getByTestId("navigator-toggle").click();
    expect(Number(await year(page).textContent())).toBeGreaterThanOrEqual(1970);
  });

  test("direct entry sets the year and rejects years outside the archive", async ({ page }) => {
    const entry = page.getByTestId("navigator-entry");
    await entry.fill("1989");
    await entry.press("Enter");
    await expect(year(page)).toHaveText("1989");
    await entry.fill("1850");
    await entry.press("Enter");
    await expect(page.getByRole("alert").filter({ hasText: "1900 to 2025" })).toBeVisible();
    await expect(year(page)).toHaveText("1989");
  });

  test("dragging the hand around the dial changes the year in both directions", async ({ page }) => {
    const dial = page.locator("svg", { has: page.getByTestId("navigator-dial") });
    await dial.scrollIntoViewIfNeeded();
    const box = (await dial.boundingBox())!;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const r = box.width * 0.4;
    const at = (deg: number) => ({ x: cx + r * Math.sin((deg * Math.PI) / 180), y: cy - r * Math.cos((deg * Math.PI) / 180) });
    const start = at(0);
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    for (const deg of [10, 25, 45, 70, 90]) {
      const pt = at(deg);
      await page.mouse.move(pt.x, pt.y, { steps: 4 });
    }
    const forward = Number(await year(page).textContent());
    expect(forward).toBeGreaterThan(1990);
    for (const deg of [60, 20, -20, -60, -100]) {
      const pt = at(deg);
      await page.mouse.move(pt.x, pt.y, { steps: 4 });
    }
    await page.mouse.up();
    expect(Number(await year(page).textContent())).toBeLessThan(1930);
  });

  test("context updates with the year and comes from the archive", async ({ page }) => {
    const context = page.getByTestId("navigator-context");
    await expect(context).toContainText("1960s");
    await expect(context).toContainText("Nigeria became independent");
    const entry = page.getByTestId("navigator-entry");
    await entry.fill("1969");
    await entry.press("Enter");
    await expect(context).toContainText(/Moon/);
    await entry.fill("2001");
    await entry.press("Enter");
    await expect(context).toContainText("2000s");
  });

  test("Explore opens the chosen year", async ({ page }) => {
    const entry = page.getByTestId("navigator-entry");
    await entry.fill("1994");
    await entry.press("Enter");
    const explore = page.getByTestId("navigator-explore");
    await expect(explore).toHaveText(/Explore 1994/);
    await explore.click();
    await expect(page).toHaveURL(/\/time-machine\/1994$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("1994");
  });
});

test("Time Navigator responds to touch", async ({ page, isMobile }) => {
  test.skip(!isMobile, "touch project only");
  await open(page, "/");
  const dial = page.locator("svg", { has: page.getByTestId("navigator-dial") });
  await dial.scrollIntoViewIfNeeded();
  const box = (await dial.boundingBox())!;
  // Tap the scale at about three o'clock, which is the year 2000.
  await page.touchscreen.tap(box.x + box.width * 0.9, box.y + box.height / 2);
  const tapped = Number(await page.getByTestId("navigator-year").textContent());
  expect(tapped).toBeGreaterThan(1990);
  expect(tapped).toBeLessThan(2010);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
