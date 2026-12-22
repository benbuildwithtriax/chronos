import { expect, test } from "@playwright/test";
import { open, watchErrors } from "./helpers";

test.describe("Search", () => {
  test("a name finds its article", async ({ page }) => {
    await open(page, "/search?q=Mandela");
    await expect(page.getByTestId("search-count")).toContainText("for “Mandela”");
    await expect(page.getByTestId("search-results").locator("a").first()).toContainText(/Mandela/);
  });

  test("a plain question about how computers evolved returns computing records", async ({ page }) => {
    await open(page, "/search");
    await page.getByRole("searchbox").fill("How did computers evolve?");
    await expect(page.getByTestId("search-results").locator("li").first()).toBeVisible();
    await expect(page.getByTestId("search-results")).toContainText(/comput/i);
  });

  test("“when the Berlin Wall fell” is answered from the archive's 1989 entries", async ({ page }) => {
    await open(page, "/search");
    await page.getByRole("searchbox").fill("What was happening in Nigeria when the Berlin Wall fell?");
    const answer = page.getByTestId("search-answer").first();
    await expect(answer).toContainText("Berlin Wall");
    await expect(answer).toContainText("Nigeria, 1989");
    await expect(answer).toContainText("selective snapshot");
    await expect(answer.getByRole("link", { name: "The world in 1989" })).toHaveAttribute("href", "/time-machine/1989");
  });

  test("“when I was born” asks for the year instead of guessing", async ({ page }) => {
    await open(page, "/search?q=What%20technologies%20existed%20when%20I%20was%20born%3F");
    const answer = page.getByTestId("search-answer").first();
    await expect(answer).toContainText("does not know or store your birth year");
    await expect(answer.getByRole("link", { name: /Personal Time Machine/ })).toHaveAttribute("href", "/time-machine");
  });

  test("African leaders in the 1960s returns people and events from that decade", async ({ page }) => {
    await open(page, "/search?q=African%20leaders%20in%20the%201960s");
    await expect(page.getByTestId("search-results").locator("li").first()).toBeVisible();
    await expect(page.getByTestId("search-results")).toContainText(/Nkrumah|Lumumba|Azikiwe|Balewa|Nyerere|Kenyatta|independence/i);
  });

  test("a bare year gives the year card and its page", async ({ page }) => {
    await open(page, "/search?q=1960");
    await expect(page.getByTestId("search-answer").first()).toContainText("The world in 1960");
  });

  test("type and decade filters narrow the list and persist in the address", async ({ page }) => {
    await open(page, "/search?q=Nigeria");
    const count = async () => Number((await page.getByTestId("search-count").innerText()).match(/\d+/)![0]);
    const all = await count();
    await page.getByRole("button", { name: /^Events/ }).click();
    await expect.poll(count).toBeLessThan(all);
    await page.getByLabel("Decade", { exact: true }).selectOption("1960");
    await expect(page).toHaveURL(/type=Event/);
    await expect(page).toHaveURL(/decade=1960/);
    await page.reload();
    await expect(page.getByRole("searchbox")).toHaveValue("Nigeria");
    await expect(page.getByRole("button", { name: /^Events/ })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByLabel("Decade", { exact: true })).toHaveValue("1960");
  });

  test("nonsense gives an honest empty state", async ({ page }) => {
    await open(page, "/search?q=zzqqxxyy");
    await expect(page.getByText("Nothing in the archive matches that yet")).toBeVisible();
  });

  test("opened results are remembered in this browser and can be cleared", async ({ page }) => {
    const errors = watchErrors(page);
    await open(page, "/search?q=Apollo");
    await page.getByTestId("search-results").locator("a").first().click();
    await page.waitForURL((u) => !u.pathname.startsWith("/search"));
    await page.goto("/search");
    const recent = page.getByTestId("recently-viewed");
    await expect(recent).toBeVisible();
    await expect(recent.getByRole("link")).toHaveCount(1);
    await recent.getByRole("button", { name: "Clear" }).click();
    await expect(recent).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("suggested questions run a search", async ({ page }) => {
    await open(page, "/search");
    await page.getByRole("button", { name: "How did people communicate before mobile phones?" }).click();
    await expect(page.getByTestId("search-results")).toContainText(/communicate|telephone|phone/i);
  });
});
