import { expect, test } from "@playwright/test";

test("la page du club répond", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.ok() || res?.status() === 304).toBeTruthy();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courez. Poussez. Tenez.");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
});

test("la connexion demande un mot de passe et garde le bouton démo", async ({ page }) => {
  await page.goto("/connexion");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Se connecter");
  await expect(page.getByTestId("entrer")).toBeDisabled();
  await expect(page.getByTestId("demo")).toBeEnabled();
  await expect(page.getByTestId("demo")).toHaveText("Essayer avec un compte démo");
});
