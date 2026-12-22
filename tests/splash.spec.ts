import { expect, test } from "@playwright/test";

test.describe("Opening sequence", () => {
  test("first visit shows the sequence, and Enter leads into the homepage", async ({ page }) => {
    await page.goto("/");
    const splash = page.getByTestId("splash");
    await expect(splash).toBeVisible();
    await expect(page.getByTestId("splash-skip")).toBeVisible();
    const enter = page.getByTestId("splash-enter");
    await expect(enter).toBeFocused({ timeout: 9000 });
    await enter.click();
    await expect(splash).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => sessionStorage.getItem("chronos-entered"))).toBe("1");
  });

  test("can be skipped immediately, and with Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("splash-skip").click();
    await expect(page.getByTestId("splash")).toBeHidden();
    // Clear both flags so this is a full first visit again, not the short returning-visitor entry.
    await page.evaluate(() => {
      sessionStorage.clear();
      localStorage.clear();
    });
    await page.reload();
    await expect(page.getByTestId("splash")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("splash")).toBeHidden();
  });

  test("does not repeat within a session or on other pages", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("splash-skip").click();
    await expect(page.getByTestId("splash")).toBeHidden();
    await page.reload();
    await expect(page.getByTestId("splash")).toBeHidden();
    await page.goto("/decades");
    await expect(page.getByTestId("splash")).toBeHidden();
  });

  test("direct navigation to an inner page never shows it", async ({ page }) => {
    await page.goto("/events/nigerian-independence");
    await expect(page.getByTestId("splash")).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("a returning visitor gets a brief transition that ends by itself", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("chronos-visited", "1"));
    await page.goto("/");
    await expect(page.getByTestId("splash")).toBeVisible();
    await expect(page.getByTestId("splash")).toBeHidden({ timeout: 5000 });
  });

  test("reduced motion: the way in is available at once", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByTestId("splash-enter")).toBeVisible({ timeout: 2000 });
    await page.getByTestId("splash-enter").click();
    await expect(page.getByTestId("splash")).toBeHidden();
    await context.close();
  });

  test("without JavaScript the page is readable and the overlay clears by itself", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    // The boot script cannot run, so the overlay never appears at all.
    await expect(page.getByTestId("splash")).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await context.close();
  });

  test("the page content is in the document underneath the sequence", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("splash")).toBeVisible();
    expect(await page.locator("main h1").count()).toBe(1);
    expect(await page.locator("main a[href='/decades/1960s']").count()).toBeGreaterThan(0);
  });

  test("never traps the visitor: it leaves by itself", async ({ page }) => {
    test.setTimeout(30_000);
    await page.goto("/");
    await expect(page.getByTestId("splash")).toBeVisible();
    await expect(page.getByTestId("splash")).toBeHidden({ timeout: 16_000 });
  });
});
