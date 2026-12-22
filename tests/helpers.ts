import type { Page } from "@playwright/test";

/** Opens a page with the opening sequence already dismissed for this session. */
export async function open(page: Page, path: string) {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem("chronos-entered", "1");
    } catch {
      /* ignore */
    }
  });
  await page.goto(path);
}

/** Collects uncaught errors and console errors for a page. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}
