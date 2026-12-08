import { expect, test } from "@playwright/test";

test("la porte est la salle, les formules n’ont pas de prix", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
  await expect(page.getByRole("img", { name: "La salle Club Ligne, en journée." })).toBeVisible();
  await expect(page.getByTestId("seance-publique-sortie")).toContainText("Sortie longue");
  await expect(page.getByTestId("seance-publique-force")).toContainText("Complet");
  await expect(page.getByTestId("login")).toHaveText("Se connecter");
  await expect(page.getByText("Une salle de cours. On entre sans compte.")).toBeVisible();
  await expect(page.getByTestId("porte-paire")).toContainText("sans paire");
  const offres = page.getByTestId("offres");
  await expect(offres).toHaveCSS("background-color", "rgb(17, 17, 17)");
  await offres.hover();
  await expect(offres).toHaveCSS("background-color", "rgb(51, 51, 51)");
  await expect(offres).toHaveCSS("color", "rgb(255, 255, 255)");
  await offres.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Les formules");
  await expect(page.getByTestId("formule-séance")).toContainText("Un cours.");
  await expect(page.getByTestId("option-paire")).toContainText("une option");
  await expect(page.locator("body")).not.toContainText("€");
  await page.getByTestId("retour-salle").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
});

test("champs vides : se connecter est inactif, le compte démo reste proposé", async ({ page }) => {
  await page.goto("/connexion");
  const entrer = page.getByTestId("entrer");
  const inscrire = page.getByTestId("inscrire");
  const demo = page.getByTestId("demo");
  await expect(entrer).toBeDisabled();
  await expect(inscrire).toBeDisabled();
  await expect(demo).toBeEnabled();
  await expect(demo).toHaveText("Essayer avec un compte démo");
  await expect(page.getByTestId("form-demo").locator('input[type="password"], input[name="motdepasse"], input[name="email"]')).toHaveCount(0);
  await page.getByTestId("email").fill("autre@exemple.fr");
  await expect(entrer).toBeDisabled();
  await page.getByTestId("motdepasse").fill("un-mot-de-passe");
  await expect(entrer).toBeEnabled();
  await expect(demo).toBeEnabled();
});

test("sans secret Supabase, rien n'est créé et les pages privées restent fermées", async ({ page }) => {
  test.skip(Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL), "ce contrôle vaut sans secret local");
  await page.goto("/membre");
  await expect(page).toHaveURL(/\/connexion$/);
  await page.goto("/bureau");
  await expect(page).toHaveURL(/\/connexion$/);
  await page.getByTestId("email").fill("autre@exemple.fr");
  await page.getByTestId("motdepasse").fill("un-mot-de-passe");
  await page.getByTestId("entrer").click();
  await expect(page.getByTestId("login-erreur")).toHaveText("Supabase est en pause. Rien n’a été créé.");
  await expect(page.getByTestId("compte")).toHaveCount(0);
});
