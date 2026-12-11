import { expect, test } from "@playwright/test";

async function tient(page: import("@playwright/test").Page) {
  const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(deborde).toBe(false);
}

test("l’accueil présente le club, pas le planning", async ({ page }) => {
  for (const largeur of [1440, 1280, 390]) {
    await page.setViewportSize({ width: largeur, height: largeur === 390 ? 844 : 900 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
    await expect(page).toHaveTitle("Club Allure");
    const icones = await page.locator('link[rel="icon"]').evaluateAll((els) =>
      els.map((el) => ({ href: el.getAttribute("href"), media: el.getAttribute("media") })),
    );
    expect(icones).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ href: expect.stringContaining("allure-clair.svg"), media: "(prefers-color-scheme: light)" }),
        expect.objectContaining({ href: expect.stringContaining("allure-sombre.svg"), media: "(prefers-color-scheme: dark)" }),
      ]),
    );
    await expect(page.getByRole("link", { name: "ALLURE" })).toBeVisible();
    await expect(page.getByTestId("entete").locator("svg")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courez. Poussez. Tenez.");
    await expect(page.getByRole("link", { name: "Découvrir le concept" })).toBeVisible();
    const faits = page.getByTestId("faits-hero");
    await expect(faits).toContainText("12");
    await expect(faits).toContainText("tapis face aux fenêtres");
    await expect(faits).toContainText("3 façons de s’entraîner · 3 coachs · 30 à 45 min");
    await expect(page.getByRole("heading", { name: "Une séance, trois temps." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Vous réservez" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Le coach donne l’allure" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Vous essayez une paire, si vous voulez" })).toBeVisible();
    await expect(page.getByTestId("plan-salle").getByText("Fenêtres", { exact: true })).toBeVisible();
    await expect(page.getByTestId("plan-salle").getByRole("button", { name: /^Tapis \d{2}$/ })).toHaveCount(12);
    await expect(page.getByTestId("plan-salle").getByRole("button", { name: "Zone force", exact: true })).toBeVisible();
    const vitres = await page.getByTestId("vitres").evaluate((el) => getComputedStyle(el).borderTopWidth);
    expect(vitres).toBe("0px");
    await page.getByTestId("plan-salle").getByRole("button", { name: "Zone force", exact: true }).click();
    await expect(page.getByTestId("plan-salle")).toContainText("barres, anneaux et banc");
    await expect(page.getByRole("link", { name: "Visiter la salle →" })).toHaveAttribute("href", "/salle");
    await expect(page.getByRole("link", { name: "Rase Fluo" })).toHaveAttribute("href", "/boutique/rase?coloris=fluo");
    await expect(page.getByRole("link", { name: "Cadence Rose acide" })).toHaveAttribute("href", "/boutique/cadence?coloris=rose-acide");
    await expect(page.getByRole("link", { name: "Appui Orange bleu" })).toHaveAttribute("href", "/boutique/appui?coloris=orange-bleu");
    await expect(page.getByRole("link", { name: "Rase Menthe" })).toHaveAttribute("href", "/boutique/rase?coloris=menthe");
    await expect(page.getByRole("link", { name: /Course/ })).toHaveAttribute("href", "/planning");
    await expect(page.getByRole("heading", { name: "Inès", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Rafik", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Maëlle", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Séance d’essai" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Carte de séances" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Abonnement" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Voir les formules →" })).toHaveAttribute("href", "/formules");
    await expect(page.getByRole("heading", { name: "Votre premier départ ?" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Le planning." })).toHaveCount(0);
    await expect(page.getByText("Choisissez votre tapis.")).toHaveCount(0);
    await expect(page.getByText("Prochain départ")).toHaveCount(0);
    await expect(page.getByText("18:30")).toHaveCount(0);
    await expect(page.getByText("Image générée")).toHaveCount(0);
    await expect(page.getByText("Voir ce qui vient de se passer")).toHaveCount(0);
    const entete = await page.getByTestId("entete").boundingBox();
    const titre = await page.getByRole("heading", { level: 1 }).boundingBox();
    expect(entete && titre).toBeTruthy();
    expect(titre!.y).toBeGreaterThanOrEqual(entete!.y + entete!.height - 1);
    const coupe = await page.evaluate(() => {
      const hors: string[] = [];
      for (const el of document.querySelectorAll("h1, h2, h3, [data-testid='faits-hero']")) {
        const rect = el.getBoundingClientRect();
        let parent = el.parentElement;
        while (parent && parent !== document.body) {
          const style = getComputedStyle(parent);
          if (style.overflowX !== "visible" || style.overflowY !== "visible") {
            const box = parent.getBoundingClientRect();
            if (rect.left < box.left - 1 || rect.right > box.right + 1 || rect.top < box.top - 1 || rect.bottom > box.bottom + 1) {
              hors.push((el.textContent || "").trim().slice(0, 60));
              break;
            }
          }
          parent = parent.parentElement;
        }
      }
      return hors;
    });
    expect(coupe).toEqual([]);
    await tient(page);
  }
});

test("le plan n’allume qu’une zone à la fois", async ({ page }) => {
  for (const largeur of [1440, 390]) {
    await page.setViewportSize({ width: largeur, height: largeur === 390 ? 844 : 1000 });
    await page.goto("/");
    const plan = page.getByTestId("plan-salle");
    const tapis = plan.getByRole("group", { name: "Tapis" });

    async function uneSeule(id: string, legende: string) {
      await expect(plan.locator("[data-testid^='zone-'][aria-pressed='true']")).toHaveCount(id === "tapis" ? 0 : 1);
      if (id !== "tapis") await expect(plan.getByTestId(`zone-${id}`)).toHaveAttribute("aria-pressed", "true");
      await expect(plan.locator("[data-testid^='carte-'][aria-pressed='true']")).toHaveCount(1);
      await expect(plan.getByTestId(`carte-${id}`)).toHaveAttribute("aria-pressed", "true");
      await expect(plan.getByTestId("legende-plan")).toContainText(legende);
    }

    await expect(tapis.getByRole("button", { pressed: true })).toHaveCount(1);
    await expect(tapis.getByRole("button", { name: "Tapis 01" })).toHaveAttribute("aria-pressed", "true");
    await uneSeule("tapis", "Tapis 01");
    const boite = await tapis.getByRole("button", { name: "Tapis 01" }).locator("i").boundingBox();
    expect(boite).toBeTruthy();
    expect(boite!.height).toBeGreaterThan(boite!.width * 1.8);

    await plan.getByTestId("zone-plateau").hover();
    await uneSeule("plateau", "Plateau");
    await expect(tapis.getByRole("button", { pressed: true })).toHaveCount(0);
    await expect(plan.getByTestId("zone-force")).toHaveAttribute("aria-pressed", "false");

    await tapis.getByRole("button", { name: "Tapis 04" }).hover();
    await expect(tapis.getByRole("button", { pressed: true })).toHaveCount(1);
    await expect(tapis.getByRole("button", { name: "Tapis 04" })).toHaveAttribute("aria-pressed", "true");
    await uneSeule("tapis", "Tapis 04");

    await plan.getByTestId("zone-vestiaires").click();
    await uneSeule("vestiaires", "Vestiaires");
    await expect(tapis.getByRole("button", { pressed: true })).toHaveCount(0);

    await plan.getByTestId("carte-recuperation").click();
    await uneSeule("recuperation", "Récupération");

    await plan.getByTestId("carte-tapis").click();
    await expect(tapis.getByRole("button", { name: "Tapis 01" })).toHaveAttribute("aria-pressed", "true");
    await expect(tapis.getByRole("button", { pressed: true })).toHaveCount(1);
    await uneSeule("tapis", "Tapis 01");

    await expect(plan.getByRole("button", { name: "Coach", exact: true })).toHaveCount(0);
    await expect(plan.getByRole("button", { name: "Entrée", exact: true })).toHaveCount(0);
    await expect(plan.getByRole("button", { name: "Fenêtres", exact: true })).toHaveCount(0);
  }
});

test("les fiches restent sous la barre fixe, en thème sombre", async ({ page }) => {
  test.setTimeout(120_000);
  for (const largeur of [1440, 1280, 390]) {
    await page.setViewportSize({ width: largeur, height: largeur === 390 ? 844 : 900 });
    for (const slug of ["cadence", "rase"]) {
      await page.goto(`/boutique/${slug}`);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
      const fond = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      expect(fond).toBe("rgb(12, 15, 19)");
      const entete = page.getByTestId("entete");
      await expect(entete).toHaveCSS("position", "fixed");
      await expect(entete).toHaveCSS("background-color", "rgb(21, 26, 33)");
      await expect(entete).toHaveCSS("color", "rgb(232, 237, 242)");
      const barre = await entete.boundingBox();
      const retour = await page.getByRole("link", { name: "Retour à la boutique" }).boundingBox();
      const sceneBoite = await page.getByTestId("scene-chaussure").boundingBox();
      expect(barre && retour && sceneBoite).toBeTruthy();
      expect(retour!.y).toBeGreaterThanOrEqual(barre!.y + barre!.height - 1);
      expect(sceneBoite!.y).toBeGreaterThanOrEqual(barre!.y + barre!.height - 1);
      expect(sceneBoite!.height).toBeGreaterThan(largeur === 390 ? 300 : 500);
      const scene = page.getByTestId("scene-chaussure");
      await expect(scene).toHaveCSS("overflow", "hidden");
      await expect(scene).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      const suivant = slug === "rase" ? "coloris-rase-braise" : "coloris-cadence-vert-cyan";
      await page.locator(`label[for="${suivant}"]`).click();
      await expect(scene).toHaveAttribute("data-coloris", suivant.replace("coloris-", ""));
      await expect(scene).toHaveAttribute("data-mouvement", "change");
      await expect(page.getByTestId("sheen")).toHaveCount(0);
      const transition = await scene.locator("[data-etat='actif'][data-vue]").evaluate((el) => getComputedStyle(el).transitionProperty);
      expect(transition).toContain("transform");
    }
    await page.goto("/boutique");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
    const vignette = await page.locator("[data-halo]").first().evaluate((el) => getComputedStyle(el, "::before").backgroundImage);
    expect(vignette).toContain("radial-gradient");
    const enteteBoutique = page.getByTestId("entete");
    const barreBoutique = await enteteBoutique.boundingBox();
    const titreBoutique = await page.getByRole("heading", { level: 1 }).boundingBox();
    expect(barreBoutique && titreBoutique).toBeTruthy();
    expect(titreBoutique!.y).toBeGreaterThanOrEqual(barreBoutique!.y + barreBoutique!.height - 1);
    await expect(enteteBoutique).toHaveCSS("background-color", "rgb(21, 26, 33)");
    for (const chemin of ["/formules", "/panier"]) {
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

test("depuis l’accueil, la fiche Appui reste sombre et dégagée", async ({ page }) => {
  for (const largeur of [1440, 390]) {
    await page.setViewportSize({ width: largeur, height: largeur === 390 ? 844 : 900 });
    await page.goto("/");
    await page.getByRole("link", { name: "Appui Orange bleu" }).click();
    await expect(page).toHaveURL(/\/boutique\/appui\?coloris=orange-bleu/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
    const fond = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(fond).toBe("rgb(12, 15, 19)");
    const entete = page.getByTestId("entete");
    await expect(entete).toHaveCSS("position", "fixed");
    await expect(entete).toHaveCSS("background-color", "rgb(21, 26, 33)");
    const barre = await entete.boundingBox();
    const retour = await page.getByRole("link", { name: "Retour à la boutique" }).boundingBox();
    const scene = page.getByTestId("scene-chaussure");
    const photo = await scene.boundingBox();
    expect(barre && retour && photo).toBeTruthy();
    expect(retour!.y).toBeGreaterThanOrEqual(barre!.y + barre!.height - 1);
    expect(photo!.y).toBeGreaterThanOrEqual(barre!.y + barre!.height - 1);
    expect(photo!.height).toBeGreaterThan(largeur === 390 ? 300 : 500);
    await expect(scene).toHaveCSS("overflow", "hidden");
    await expect(scene).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    const halo = page.getByTestId("halo");
    const haloAvant = await halo.evaluate((el) => ({
      image: getComputedStyle(el).backgroundImage,
      teinte: getComputedStyle(el).getPropertyValue("--halo").trim(),
    }));
    expect(haloAvant.image).toContain("radial-gradient");
    expect(haloAvant.teinte).not.toBe("");
    await page.locator("label[for='coloris-appui-jaune-violet']").click();
    await expect(scene).toHaveAttribute("data-coloris", "appui-jaune-violet");
    const haloApres = await page.getByTestId("halo").evaluate((el) => getComputedStyle(el).getPropertyValue("--halo").trim());
    expect(haloApres).not.toBe(haloAvant.teinte);
    await expect(scene).toHaveAttribute("data-mouvement", "change");
    const actif = scene.locator("[data-etat='actif'][data-vue]");
    const transition = await actif.evaluate((el) => getComputedStyle(el).transitionProperty);
    expect(transition).toContain("transform");
    await tient(page);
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
    await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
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
    await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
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
