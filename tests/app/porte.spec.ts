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
  await expect(page.getByRole("img", { name: "Une paire posée avant le cours." })).toBeVisible();
  const offres = page.getByTestId("offres");
  await expect(offres).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await offres.hover();
  await expect(offres).toHaveCSS("background-color", "rgb(28, 27, 25)");
  await expect(offres).toHaveCSS("color", "rgb(255, 255, 255)");
  await offres.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Les formules");
  await expect(page.getByTestId("formule-séance")).toContainText("Un cours.");
  await expect(page.getByTestId("option-paire")).toContainText("une option");
  await expect(page.locator("body")).not.toContainText("€");
  await page.getByTestId("retour-salle").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
});

test("un e-mail connu entre, un e-mail inconnu reste dehors", async ({ page }) => {
  await page.goto("/connexion");
  const entrer = page.getByTestId("entrer");
  await expect(entrer).toBeDisabled();
  await page.getByTestId("email").fill("autre@exemple.fr");
  await entrer.click();
  await expect(page.getByTestId("login-erreur")).toHaveText("Cet e-mail n’est pas un compte du club.");
  await page.getByTestId("email").fill("lea@ligne.club");
  await page.getByTestId("entrer").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Prochaine séance");
  await expect(page.getByTestId("prochaine")).toContainText("Renfo");
  await expect(page.getByTestId("prochaine")).toContainText("Sans paire");
  await expect(page.getByTestId("possible-sortie")).toBeVisible();
  await expect(page.getByTestId("compte")).toHaveText("lea@ligne.club");
  await page.getByTestId("deconnexion").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
});

test("la salle entre sur les séances et voit Léa", async ({ page }) => {
  await page.goto("/connexion");
  await page.getByTestId("email").fill("salle@ligne.club");
  await page.getByTestId("entrer").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Séances");
  await expect(page.getByTestId("bureau-renfo")).toContainText("3 inscrits");
  await page.getByTestId("bureau-renfo").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Renfo");
  await expect(page.getByTestId("inscrit-r-renfo")).toContainText("Léa");
  await expect(page.getByTestId("autres")).toHaveText("2 autres inscrits");
  await page.getByTestId("retour-bureau").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Séances");
});
