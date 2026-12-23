import { expect, test } from "@playwright/test";
import { open, watchErrors } from "./helpers";

test.describe("the Atlas", () => {
  test("marks events on the map and fills in as the year advances", async ({ page }) => {
    const errors = watchErrors(page);
    await open(page, "/atlas");
    const count = page.getByTestId("atlas-count");
    await expect(count).toContainText(/84 events in \d+ places, 1900–2025/);
    // The base map is a separate static file; it must be there.
    expect((await page.request.get("/map/world.svg")).status()).toBe(200);

    await open(page, "/atlas?year=1950");
    await expect(page.getByTestId("atlas-year-value")).toHaveText("1950");
    const early = Number((await count.textContent())!.match(/^(\d+)/)![1]);
    expect(early).toBeGreaterThan(3);
    expect(early).toBeLessThan(30);
    expect(errors).toEqual([]);
  });

  test("choosing a place lists what happened there, and the choice survives a reload", async ({ page }) => {
    await open(page, "/atlas?view=africa");
    await page.getByTestId("atlas-marker-lagos").focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/place=lagos/);
    const panel = page.getByTestId("atlas-panel");
    await expect(panel.getByRole("heading", { name: "Lagos, Nigeria" })).toBeVisible();
    await expect(panel.getByRole("link", { name: /Nigeria's Independence/ })).toBeVisible();
    await page.reload();
    await expect(panel.getByRole("heading", { name: "Lagos, Nigeria" })).toBeVisible();
    await panel.getByRole("link", { name: /FESTAC/ }).click();
    await expect(page).toHaveURL(/\/events\/festac-77$/);
  });

  test("the theme filter narrows the map", async ({ page }) => {
    await open(page, "/atlas");
    await page.getByTestId("atlas-theme").selectOption("space");
    await expect(page).toHaveURL(/theme=space/);
    await expect(page.getByTestId("atlas-count")).toContainText("space exploration only");
    await expect(page.getByTestId("atlas-marker-baikonur-cosmodrome")).toBeVisible();
    await expect(page.getByTestId("atlas-marker-lagos")).toHaveCount(0);
  });

  test("African states: the year decides which are under way, and a bar opens its history", async ({ page }) => {
    await open(page, "/atlas");
    const atlas = page.getByTestId("africa-atlas");
    await atlas.scrollIntoViewIfNeeded();
    await expect(atlas.getByTestId("africa-atlas-year")).toHaveText("1350 CE");
    await expect(atlas.getByRole("link", { name: "The Mali Empire" })).toBeVisible();
    await expect(atlas.getByRole("link", { name: "The Sokoto Caliphate" })).toHaveCount(0);
    // Keyboard to the start of the scale: only the Nile valley states remain.
    await atlas.getByTestId("africa-atlas-slider").focus();
    await page.keyboard.press("Home");
    await expect(atlas.getByTestId("africa-atlas-year")).toHaveText("3100 BCE");
    await expect(atlas.getByRole("link", { name: "Ancient Egypt" })).toBeVisible();
    await expect(atlas.getByRole("link", { name: "The Mali Empire" })).toHaveCount(0);

    await atlas.getByTestId("africa-band-benin-kingdom").click();
    const detail = atlas.getByTestId("africa-atlas-detail");
    await expect(detail.getByRole("heading", { name: "The Kingdom of Benin" })).toBeVisible();
    await expect(detail).toContainText("Benin City");
    await detail.getByRole("link", { name: /Read the history/ }).click();
    await expect(page).toHaveURL(/\/africa\/benin-kingdom$/);
  });
});

test.describe("the connections engine", () => {
  test("turns around a chosen neighbour and remembers the path", async ({ page }) => {
    const errors = watchErrors(page);
    await open(page, "/connections");
    const focus = page.getByTestId("connections-focus");
    await expect(focus.getByRole("heading")).toHaveText("Nigeria's Independence");
    await expect(page.getByTestId("connections-before").getByTestId("connections-neighbour").first()).toBeVisible();

    await page.getByTestId("connections-after").getByRole("button", { name: /The Nigerian Civil War/ }).click();
    await expect(page).toHaveURL(/at=event(%3A|:)nigerian-civil-war/);
    await expect(focus.getByRole("heading")).toHaveText("The Nigerian Civil War");
    const trail = page.getByTestId("connections-trail");
    await expect(trail).toContainText("Nigeria's Independence");

    // The trail leads back, and so does the browser.
    await trail.getByRole("button", { name: "Nigeria's Independence" }).click();
    await expect(focus.getByRole("heading")).toHaveText("Nigeria's Independence");
    await page.goBack();
    await expect(focus.getByRole("heading")).toHaveText("The Nigerian Civil War");
    await focus.getByRole("link", { name: /Read the full entry/ }).click();
    await expect(page).toHaveURL(/\/events\/nigerian-civil-war$/);
    expect(errors).toEqual([]);
  });

  test("traces the shortest stated route between two entries", async ({ page }) => {
    await open(page, "/connections?at=event:nigerian-independence");
    await page.getByTestId("connections-target").selectOption("event:launch-of-m-pesa");
    await expect(page).toHaveURL(/to=event(%3A|:)launch-of-m-pesa/);
    const trace = page.getByTestId("connections-trace");
    await expect(trace.getByTestId("connections-route-length")).toContainText(/\d+ steps?/);
    await expect(trace.getByRole("button", { name: "M-Pesa and the Mobile Money Revolution" })).toBeVisible();
  });

  test("people sit at the centre too, and unknown ids fall back safely", async ({ page }) => {
    await open(page, "/connections?at=person:nelson-mandela");
    await expect(page.getByTestId("connections-focus").getByRole("heading")).toHaveText("Nelson Mandela");
    await expect(page.getByTestId("connections-after").getByRole("button", { name: /The Release of Nelson Mandela/ })).toBeVisible();
    await open(page, "/connections?at=event:no-such-thing");
    await expect(page.getByTestId("connections-focus").getByRole("heading")).toHaveText("Nigeria's Independence");
  });
});

test.describe("quick search", () => {
  test("opens from the keyboard, finds an entry and goes to it", async ({ page }) => {
    await open(page, "/decades");
    await page.locator("body").press("Control+k");
    const dialog = page.getByTestId("quick-search");
    await expect(dialog).toBeVisible();
    await page.getByTestId("quick-search-input").fill("mandela");
    const first = dialog.getByTestId("quick-search-result").first();
    await expect(first).toContainText(/Mandela/);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/mandela/);
    await expect(dialog).toBeHidden();
  });

  test("opens from the header button and closes with Escape", async ({ page }) => {
    await open(page, "/timeline");
    await page.getByTestId("quick-search-open").click();
    await expect(page.getByTestId("quick-search")).toBeVisible();
    await expect(page.getByTestId("quick-search-input")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("quick-search")).toBeHidden();
    await expect(page).toHaveURL(/\/timeline$/);
  });
});

test.describe("lives and years", () => {
  test("a birth year shows a life alongside history", async ({ page }) => {
    await open(page, "/time-machine/1960");
    const life = page.getByTestId("lifetime");
    await expect(life.getByRole("heading", { level: 2 })).toContainText("How old you were");
    const moon = life.getByRole("link", { name: /Apollo 11/ });
    await expect(moon).toContainText("Age 9");
    await expect(life.getByRole("link", { name: /Nigeria's Independence/ })).toContainText("Born");
  });

  test("a biography shows what the person lived through, marking what they took part in", async ({ page }) => {
    await open(page, "/people/nelson-mandela");
    const life = page.getByTestId("lifetime");
    await expect(life.getByRole("link", { name: /The Release of Nelson Mandela/ })).toContainText("Linked to this life");
    await expect(life.getByRole("link", { name: /The Release of Nelson Mandela/ })).toContainText("Age 72");
    await life.getByRole("link", { name: /connections/ }).click();
    await expect(page).toHaveURL(/\/connections\?at=person(%3A|:)nelson-mandela/);
  });

  test("an event page shows the same year elsewhere and links to the map and the connections", async ({ page }) => {
    await open(page, "/events/fall-of-the-berlin-wall");
    await expect(page.getByTestId("meanwhile").getByRole("heading")).toHaveText("Meanwhile, in 1989");
    await page.getByRole("link", { name: /Berlin on the Atlas/ }).click();
    await expect(page).toHaveURL(/\/atlas\?view=europe&place=berlin/);
    await expect(page.getByTestId("atlas-panel").getByRole("heading", { name: "Berlin, Germany" })).toBeVisible();
  });
});

test.describe("compare", () => {
  test("sets two years side by side and keeps the choice in the address", async ({ page }) => {
    const errors = watchErrors(page);
    await open(page, "/compare");
    await expect(page.getByTestId("compare-summary-a")).toContainText("1960");
    await expect(page.getByTestId("compare-summary-b")).toContainText("2020");
    await expect(page.getByTestId("compare-distance")).toContainText("60 years apart");
    expect(await page.getByTestId("compare-section").count()).toBeGreaterThan(5);

    await page.getByTestId("compare-b").selectOption("1994");
    await expect(page).toHaveURL(/mode=years&a=1960&b=1994/);
    await expect(page.getByTestId("compare-distance")).toContainText("34 years apart");
    await page.getByTestId("compare-swap").click();
    await expect(page.getByTestId("compare-summary-a")).toContainText("1994");
    await page.reload();
    await expect(page.getByTestId("compare-summary-a")).toContainText("1994");
    await expect(page.getByTestId("compare-summary-b")).toContainText("1960");
    expect(errors).toEqual([]);
  });

  test("compares decades and centuries, and says when the record is thin", async ({ page }) => {
    await open(page, "/compare");
    await page.getByTestId("compare-mode-decades").click();
    await expect(page).toHaveURL(/mode=decades/);
    await expect(page.getByTestId("compare-summary-a")).toContainText("1960s");
    await expect(page.getByTestId("compare-summary-b")).toContainText("2010s");
    await expect(page.getByRole("heading", { name: "Nigeria", exact: true })).toBeVisible();

    await open(page, "/compare?mode=centuries&a=14&b=20");
    await expect(page.getByTestId("compare-summary-a")).toContainText("14th century");
    await expect(page.getByTestId("compare-summary-a")).toContainText("year-by-year record begins in 1900");
    await expect(page.getByTestId("compare-summary-b")).not.toContainText("year-by-year record");
    await expect(page.getByTestId("compare").getByRole("link", { name: "Mali Empire" })).toBeVisible();
    await expect(page.getByTestId("compare-distance")).toContainText("6 centuries apart");
  });

  test("an unknown choice falls back to the default and a failed load can be retried", async ({ page }) => {
    await open(page, "/compare?mode=years&a=1066&b=banana");
    await expect(page.getByTestId("compare-summary-a")).toContainText("1960");

    let block = true;
    await page.route("**/data/compare/years/1975", (route) => (block ? route.abort() : route.continue()));
    await page.getByTestId("compare-a").selectOption("1975");
    await expect(page.getByTestId("compare-error")).toBeVisible();
    block = false;
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByTestId("compare-summary-a")).toContainText("1975");
  });
});
