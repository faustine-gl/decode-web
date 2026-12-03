import { expect, test } from "@playwright/test";

test("l’essai atelier-ui ouvre les formules", async ({ page }) => {
  await page.goto("/ui/atelier");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
  await expect(page.getByRole("img", { name: "La salle Club Ligne, en journée." })).toBeVisible();
  await expect(page.getByText("Une salle de cours. On entre sans compte.")).toBeVisible();
  const offres = page.getByTestId("offres");
  await expect(offres).toHaveCSS("background-color", "rgb(85, 104, 236)");
  await offres.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Les formules");
  await expect(page.locator("body")).not.toContainText("€");
});
