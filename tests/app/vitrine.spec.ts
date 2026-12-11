import { expect, test } from "@playwright/test";

async function tient(page: import("@playwright/test").Page) {
  const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(deborde).toBe(false);
}

test("l’accueil présente le club, pas le planning", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courez. Poussez. Tenez.");
  await expect(page.getByRole("heading", { name: "La salle, et le concept." })).toBeVisible();
  await expect(page.getByText("Essayer une paire pendant le cours reste une option")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Le planning." })).toHaveCount(0);
  await expect(page.getByText("Choisissez votre tapis.")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Course" })).toHaveCount(0);
  await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
  await expect(page.getByText("Voir ce qui vient de se passer")).toHaveCount(0);
});

test("l’en-tête du planning reste sombre, sur la photo", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/planning");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
  const hero = page.getByTestId("hero-planning");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText("Le planning.");
  const couleur = await hero.getByRole("heading", { level: 1 }).evaluate((el) => getComputedStyle(el).color);
  expect(couleur).toBe("rgb(255, 255, 255)");
  const photo = await hero.locator("img").boundingBox();
  expect(photo).not.toBeNull();
  expect(photo!.x).toBeLessThan(2);
  expect(Math.abs(photo!.width - 1280)).toBeLessThan(2);
  await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
});

test("formules, boutique, rase menthe et panier", async ({ page }) => {
  test.setTimeout(120_000);
  for (const largeur of [1280, 390]) {
    await page.setViewportSize({ width: largeur, height: 844 });
    await page.context().clearCookies();

    await page.goto("/formules");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "clair");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Trois façons de venir.");
    await expect(page.getByRole("heading", { name: "Séance d’essai" })).toBeVisible();
    await expect(page.getByText("12").first()).toBeVisible();
    await expect(page.getByText("100").first()).toBeVisible();
    await expect(page.getByText("79").first()).toBeVisible();
    await page.getByText("Où sont les prix ?").click();
    await expect(page.getByText("Ce ne sont pas les prix de Decode.")).toBeVisible();
    await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
    await tient(page);

    await page.goto("/boutique");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "clair");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Essayez en courant, achetez ensuite.");
    await expect(page.getByRole("heading", { name: "Rase" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Socle" })).toBeVisible();
    const src = await page.locator("article img").first().getAttribute("src");
    expect(src).toContain("rase-menthe");
    expect(src).not.toContain("cobalt");
    await expect(page.getByText("129").first()).toBeVisible();
    await tient(page);

    await page.goto("/boutique?usage=renfo&famille=menthe");
    await expect(page.getByText("Aucun modèle avec ces filtres.")).toBeVisible();

    await page.goto("/boutique/rase");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "clair");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rase");
    await expect(page.locator("#coloris-rase-menthe")).toBeChecked();
    await expect(page.locator("#coloris-rase-cobalt")).not.toBeChecked();
    await expect(page.locator("input[name='coloris']")).toHaveCount(8);
    await expect(page.locator("[data-prix=base]")).toContainText("129");
    await expect(page.locator("[data-prix=perso]")).toBeHidden();
    await expect(page.getByRole("button", { name: "Acheter en 40" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Louer en 40" })).toBeVisible();
    await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
    await tient(page);

    if (largeur === 1280) {
      await page.locator("#initiales").check();
      await expect(page.locator("[data-prix=perso]")).toContainText("144");
      await page.locator("#lacets-rose-neon").check();
      await page.locator("#semelle-violet-electrique").check();
      await page.locator("input[name='initiales']").fill("fg");
      await page.getByRole("button", { name: "Acheter en 40" }).click();
      await expect(page).toHaveURL(/\/panier$/);
      await expect(page.getByTestId("total")).toContainText("144");
      await expect(page.getByText("FG")).toBeVisible();
      await expect(page.getByTestId("panier")).toContainText("Panier (1)");
      await page.getByRole("button", { name: "Retirer", exact: true }).click();
      await expect(page.getByRole("heading", { name: "Votre panier est vide." })).toBeVisible();
      await expect(page.getByTestId("panier")).toHaveCount(0);
    }

    await page.goto("/boutique/rase");
    await page.getByRole("button", { name: "Louer en 40" }).click();
    await expect(page).toHaveURL(/\/panier$/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "clair");
    await expect(page.getByTestId("total")).toContainText("12");
    await page.getByRole("button", { name: "Ajouter une unité" }).click();
    await expect(page.getByTestId("total")).toContainText("24");
    await expect(page.getByTestId("panier")).toContainText("Panier (2)");
    await page.getByRole("button", { name: "Retirer", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Votre panier est vide." })).toBeVisible();
    await expect(page.getByText("Voir la boutique")).toBeVisible();
    await tient(page);
  }
});
