import { expect, test } from "@playwright/test";

test.describe("auth réelle sur la preview", () => {
  test.skip(!process.env.APERCU_URL, "lancé contre la preview Vercel, pas en CI");

  test("démo, mauvais mot de passe, inscription, déconnexion", async ({ page }) => {
    await page.goto("/connexion");
    await expect(page.getByTestId("entrer")).toBeDisabled();
    await expect(page.getByTestId("demo")).toBeEnabled();

    await page.getByTestId("email").fill("lea@ligne.club");
    await page.getByTestId("motdepasse").fill("pas-le-bon-mot-de-passe");
    await page.getByTestId("entrer").click();
    await expect(page.getByTestId("login-erreur")).toHaveText("Mauvais mot de passe.");
    await expect(page.getByTestId("compte")).toHaveCount(0);

    await page.getByTestId("demo").click();
    await expect(page.getByTestId("compte")).toHaveText("Léa");
    await page.getByTestId("deconnexion").click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courez. Poussez. Tenez.");
    await page.goto("/membre");
    await expect(page).toHaveURL(/\/mes-seances$/);
    await page.goto("/connexion");

    const adresse = `decode.l12.${Date.now()}@gmail.com`;
    await page.getByTestId("email").fill("essai@ligne.club");
    await page.getByTestId("motdepasse").fill("UnMotDePasse-12");
    await page.locator("label[for='mode-creer']").click();
    await page.getByTestId("inscrire").click();
    await expect(page.getByTestId("login-erreur")).toHaveText("Cette adresse n’est pas acceptée.");

    await page.getByTestId("email").fill(adresse);
    await page.getByTestId("motdepasse").fill("UnMotDePasse-12");
    await page.locator("label[for='mode-creer']").click();
    await page.getByTestId("inscrire").click();
    const erreur = page.getByTestId("login-erreur");
    const session = page.getByTestId("compte");
    await expect(erreur.or(session)).toBeVisible();
    if (await session.count()) {
      await expect(session).toHaveText(adresse.split("@")[0]);
      await page.getByTestId("deconnexion").click();
      await page.goto("/connexion");
      await page.getByTestId("email").fill(adresse);
      await page.getByTestId("motdepasse").fill("UnMotDePasse-12");
      await page.getByTestId("entrer").click();
      await expect(page.getByTestId("compte")).toHaveText(adresse.split("@")[0]);
      await page.getByTestId("deconnexion").click();
    } else {
      await expect(erreur).toHaveText(/Compte créé|Compte déjà existant/);
    }

    await page.goto("/connexion");
    await expect(page.getByTestId("form-demo").locator('input[type="password"], input[name="motdepasse"]')).toHaveCount(0);
    const html = await page.content();
    expect(html).not.toContain("DEMO_USER_PASSWORD");
    expect(html).not.toContain("NEXT_PUBLIC_DEMO");
  });
});
