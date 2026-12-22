import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests run against the production build.
 *   npm run build && npm test
 * They use a browser already installed on the machine (Edge by default; set
 * PW_CHANNEL=chrome to use Chrome), so no browser download is needed.
 * Set BASE_URL to test a server that is already running.
 */
const port = 3210;
const baseURL = process.env.BASE_URL ?? `http://localhost:${port}`;
const channel = process.env.PW_CHANNEL ?? "msedge";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  // One local server feeds every worker, and each page prefetches its links:
  // keep the worker count modest so timings reflect the site, not the test machine.
  workers: process.env.PW_WORKERS ? Number(process.env.PW_WORKERS) : 3,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: `npx next start -p ${port}`, url: baseURL, reuseExistingServer: true, timeout: 120_000 },
});
