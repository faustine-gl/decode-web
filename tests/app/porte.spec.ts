import { expect, test } from "@playwright/test";

test("la coque est en thème Labo, sans police distante", async ({ page }) => {
  const requetes: string[] = [];
  page.on("request", (requete) => requetes.push(requete.url()));
  const reponse = await page.goto("/");
  expect(reponse?.ok()).toBeTruthy();
  const entetes = reponse?.headers() ?? {};
  const csp = entetes["content-security-policy"] ?? "";
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).not.toContain("fonts.googleapis.com");
  expect(entetes["x-content-type-options"]).toBe("nosniff");
  expect(entetes["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(entetes["permissions-policy"]).toContain("camera=()");
  expect(entetes["permissions-policy"]).toContain("microphone=()");
  expect(entetes["permissions-policy"]).toContain("geolocation=()");
  expect(entetes["strict-transport-security"]).toContain("max-age=");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Courez. Poussez. Tenez.");
  await expect(page.getByTestId("etat")).toHaveCount(2);
  await expect(page.getByTestId("etat").first()).toHaveText("Supabase est en pause. Les données ne sont pas disponibles.");
  await expect(page.getByText("18:30")).toHaveCount(0);
  await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Principale" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Principale" }).getByRole("link", { name: "Planning", exact: true })).toBeVisible();
  await expect(page.getByText("Démo par Decode")).toBeVisible();
  await expect(page.getByTestId("coulisses")).toHaveCount(0);
  const reserver = page.locator("header").getByRole("link", { name: "Réserver une séance" });
  await expect(reserver).toHaveCSS("background-color", "rgb(61, 72, 255)");
  await reserver.hover();
  await expect(reserver).toHaveCSS("background-color", "rgb(44, 54, 217)");
  expect(requetes.some((url) => url.includes("fonts.googleapis.com") || url.includes("fonts.gstatic.com"))).toBe(false);
});

for (const largeur of [1280, 390]) {
  test(`rien ne dépasse à ${largeur}px`, async ({ page }) => {
    await page.setViewportSize({ width: largeur, height: 800 });
    await page.goto("/");
    const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(deborde).toBe(false);
    const erreurs: string[] = [];
    page.on("pageerror", (erreur) => erreurs.push(erreur.message));
    await page.goto("/connexion");
    expect(erreurs).toEqual([]);
  });
}

function chemin(location: string | undefined) {
  return new URL(location || "/", "http://127.0.0.1:3001").pathname;
}

test("anciennes adresses redirigent en 308", async ({ request }) => {
  const membre = await request.get("/membre", { maxRedirects: 0 });
  expect(membre.status()).toBe(308);
  expect(chemin(membre.headers().location)).toBe("/mes-seances");
  const bureau = await request.get("/bureau/une-seance", { maxRedirects: 0 });
  expect(bureau.status()).toBe(308);
  expect(chemin(bureau.headers().location)).toBe("/");
  const offres = await request.get("/offres", { maxRedirects: 0 });
  expect(offres.status()).toBe(308);
  expect(chemin(offres.headers().location)).toBe("/formules");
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

test("planning, salle et mes séances ont leur écran", async ({ page }) => {
  await page.goto("/planning");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Le planning.");
  await expect(page.getByRole("link", { name: "Course" })).toBeVisible();
  await expect(page.getByTestId("etat")).toHaveText("Supabase est en pause. Les données ne sont pas disponibles.");
  await page.goto("/planning?type=hybride&niveau=2");
  await expect(page.getByRole("link", { name: "Hybride" })).toHaveAttribute("aria-current", "true");

  await page.goto("/salle");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "labo");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Un couloir de lumière, douze tapis, et un plateau pour le reste.");
  await expect(page.getByRole("heading", { name: "Inès" })).toBeVisible();
  await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
  await expect(page.getByText("Course, hybride et renfo, jour par jour. Le planning est ouvert à tous, un compte sert à réserver.")).toHaveCount(0);

  await page.goto("/mes-seances");
  await expect(page).toHaveURL(/\/connexion\?suite=\/mes-seances$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Se connecter");
});

for (const chemin of ["/planning", "/salle", "/connexion"]) {
  for (const largeur of [1280, 390]) {
    test(`${chemin} ne dépasse pas à ${largeur}px`, async ({ page }) => {
      await page.setViewportSize({ width: largeur, height: 800 });
      const erreurs: string[] = [];
      page.on("pageerror", (erreur) => erreurs.push(erreur.message));
      await page.goto(chemin);
      const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
      expect(deborde).toBe(false);
      expect(erreurs).toEqual([]);
    });
  }
}

test("le planning pose le texte sur la photo, derrière la navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/planning");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Le planning.");
  await expect(page.getByText("Course, hybride et renfo, jour par jour. Le planning est ouvert à tous, un compte sert à réserver.")).toBeVisible();
  await expect(page.getByText("Prochain départ")).toHaveCount(0);
  await expect(page.getByText("Image générée – fictive")).toHaveCount(0);
  const photo = await page.locator("main img").first().boundingBox();
  const jours = await page.getByRole("navigation", { name: "Jours" }).boundingBox();
  const entete = await page.getByRole("banner").boundingBox();
  expect(photo).not.toBeNull();
  expect(jours).not.toBeNull();
  expect(entete).not.toBeNull();
  expect(photo!.x).toBeLessThan(2);
  expect(Math.abs(photo!.width - 1280)).toBeLessThan(2);
  expect(jours!.y).toBeGreaterThanOrEqual(photo!.y + photo!.height - 2);
  expect(entete!.y).toBeLessThan(photo!.y + photo!.height);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("un compte sert à réserver.")).toBeVisible();
  const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(deborde).toBe(false);
});

test("un filtre du planning ne déplace pas la page", async ({ page }) => {
  for (const largeur of [1280, 390]) {
    await page.setViewportSize({ width: largeur, height: 800 });
    await page.goto("/planning");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const avant = await page.evaluate(() => Math.round(window.scrollY));
    expect(avant).toBeGreaterThan(80);
    await page.evaluate(() => (document.querySelector("a[href*='type=course']") as HTMLAnchorElement).click());
    await expect(page).toHaveURL(/type=course/);
    const apres = await page.evaluate(() => Math.round(window.scrollY));
    expect(Math.abs(apres - avant)).toBeLessThan(24);
    await page.evaluate(() => (document.querySelector("a[href*='niveau=2']") as HTMLAnchorElement).click());
    await expect(page).toHaveURL(/niveau=2/);
    const encore = await page.evaluate(() => Math.round(window.scrollY));
    expect(Math.abs(encore - avant)).toBeLessThan(24);
    await page.evaluate(() => (document.querySelector("nav[aria-label='Jours'] a") as HTMLAnchorElement).click());
    const apresJour = await page.evaluate(() => Math.round(window.scrollY));
    expect(Math.abs(apresJour - avant)).toBeLessThan(24);
  }
});

test("une séance sans tapis n’est pas un lien", async ({ page }) => {
  await page.goto("/");
  const libelles = page.getByTestId("reservation-bientot");
  if ((await libelles.count()) === 0) return;
  await expect(libelles.first()).toHaveText("Réservation bientôt disponible");
  await expect(page.locator("a").filter({ has: libelles })).toHaveCount(0);
});

test("sans secret Supabase, le plan de salle n’invente pas de séance", async ({ page }) => {
  test.skip(Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL), "ce contrôle vaut sans secret local");
  await page.goto("/reserver/00000000-0000-4000-8000-000000000001");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Réserver.");
  await expect(page.getByTestId("etat")).toHaveText("Supabase est en pause. Les données ne sont pas disponibles.");
  await expect(page.getByText("Tempo")).toHaveCount(0);
});

test("sans secret Supabase, rien n'est créé", async ({ page }) => {
  test.skip(Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL), "ce contrôle vaut sans secret local");
  await page.goto("/connexion");
  await page.getByTestId("email").fill("autre@exemple.fr");
  await page.getByTestId("motdepasse").fill("un-mot-de-passe");
  await page.getByTestId("entrer").click();
  await expect(page.getByTestId("login-erreur")).toHaveText("Supabase est en pause. Rien n’a été créé.");
  await expect(page.getByTestId("compte")).toHaveCount(0);
});
