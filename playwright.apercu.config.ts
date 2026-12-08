import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/app",
  testMatch: "auth-reel.spec.ts",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: process.env.APERCU_URL,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
