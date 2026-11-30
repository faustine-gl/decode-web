import { test, expect } from "@playwright/test";

/**
 * Placeholder smoke — replace with a real health/home check for your app.
 * Keep at least one green path before claiming the kit "wired".
 */
test.describe("smoke", () => {
  test("la page du club répond", async ({ page }) => {
    const res = await page.goto("/");
    expect(res?.ok() || res?.status() === 304).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ligne");
  });
});
