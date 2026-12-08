import { defineConfig, devices } from "@playwright/test";

const url = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3001";

export default defineConfig({
  testDir: "./tests",
  testIgnore: ["**/parity/**"],
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: url,
    trace: "on-first-retry",
  },
  webServer: {
    command: process.env.CI
      ? "npm run start --prefix app -- --hostname 127.0.0.1 --port 3001"
      : "npm run dev --prefix app -- --hostname 127.0.0.1 --port 3001",
    url,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
