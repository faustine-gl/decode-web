import { expect, test } from "@playwright/test";

async function tient(page: import("@playwright/test").Page) {
  const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(deborde).toBe(false);
}

test("l’accueil suit la maquette : hero, départ et plan", async ({ page }) => {
  test.setTimeout(90_000);
  for (const largeur of [1280, 390]) {
    await page.setViewportSize({ width: largeur, height: largeur === 390 ? 844 : 900 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courez. Poussez. Tenez.");
    await expect(page.getByTestId("prochain-depart")).toContainText("Prochain départ");
    await expect(page.getByRole("heading", { name: "Choisissez votre tapis." })).toBeVisible();
    await expect(page.locator("#plan input[name='tapis']")).toHaveCount(12);
    await expect(page.getByText("Le choix du tapis ne concerne que les séances de course.")).toBeVisible();
    const libres = page.locator("#plan input[name='tapis']:not(:disabled)");
    expect(await libres.count()).toBeGreaterThan(1);
    const radio = libres.nth(1);
    const id = await radio.getAttribute("id");
    await page.locator(`label[for="${id}"]`).click();
    const valeur = String(await radio.getAttribute("value")).padStart(2, "0");
    await expect(page.getByTestId("numero-tapis")).toHaveText([valeur, valeur]);
    await expect(page.getByRole("heading", { name: "La salle, et le concept." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Voir tout le planning →" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Voir la boutique" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Le planning." })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Course" })).toHaveCount(0);
    await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
    await expect(page.getByText("Voir ce qui vient de se passer")).toHaveCount(0);
    const entete = await page.getByTestId("entete").boundingBox();
    const depart = await page.getByTestId("prochain-depart").boundingBox();
    const titre = await page.getByRole("heading", { level: 1 }).boundingBox();
    expect(entete && depart && titre).toBeTruthy();
    expect(depart!.y).toBeGreaterThanOrEqual(entete!.y + entete!.height - 1);
    expect(titre!.y).toBeGreaterThanOrEqual(entete!.y + entete!.height - 1);
    const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(deborde).toBe(false);
  }
});

test("les fiches restent sous la barre fixe, en thème clair", async ({ page }) => {
  test.setTimeout(120_000);
  for (const largeur of [1440, 1280, 390]) {
    await page.setViewportSize({ width: largeur, height: largeur === 390 ? 844 : 900 });
    for (const slug of ["cadence", "rase"]) {
      await page.goto(`/boutique/${slug}`);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "clair");
      const fond = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      expect(fond).toBe("rgb(245, 245, 245)");
      const entete = page.getByTestId("entete");
      await expect(entete).toHaveCSS("position", "fixed");
      await expect(entete).toHaveCSS("background-color", "rgb(255, 255, 255)");
      const barre = await entete.boundingBox();
      const retour = await page.getByRole("link", { name: "Retour à la boutique" }).boundingBox();
      const scene = await page.getByTestId("scene-chaussure").boundingBox();
      expect(barre && retour && scene).toBeTruthy();
      expect(retour!.y).toBeGreaterThanOrEqual(barre!.y + barre!.height - 1);
      expect(scene!.y).toBeGreaterThanOrEqual(barre!.y + barre!.height - 1);
      const suivant = slug === "rase" ? "coloris-rase-braise" : "coloris-cadence-vert-cyan";
      await page.locator(`label[for="${suivant}"]`).click();
      await expect(page.getByTestId("scene-chaussure")).toHaveAttribute("data-coloris", suivant.replace("coloris-", ""));
      await expect(page.getByTestId("scene-chaussure")).toHaveAttribute("data-mouvement", "change");
      await expect(page.getByTestId("sheen")).toBeVisible();
      const transition = await page
        .getByTestId("scene-chaussure")
        .locator("[data-etat='actif'][data-vue]")
        .evaluate((el) => getComputedStyle(el).transitionProperty);
      expect(transition).toContain("transform");
    }
    for (const chemin of ["/boutique", "/formules", "/panier"]) {
      await page.goto(chemin);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "clair");
      const entete = page.getByTestId("entete");
      const barre = await entete.boundingBox();
      const titre = await page.getByRole("heading", { level: 1 }).boundingBox();
      expect(barre && titre).toBeTruthy();
      expect(titre!.y).toBeGreaterThanOrEqual(barre!.y + barre!.height - 1);
      await expect(entete).toHaveCSS("background-color", "rgb(255, 255, 255)");
    }
  }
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
