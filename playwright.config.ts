import { defineConfig, devices } from "@playwright/test";

/**
 * Replace PLAYWRIGHT_BASE_URL and webServer with your app.
 * Do not hard-code product hosts in skills — use env here.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3001",
    trace: "on-first-retry",
  },
  webServer: {
    command: "npm run dev --prefix app -- --port 3001",
    url: process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3001",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
