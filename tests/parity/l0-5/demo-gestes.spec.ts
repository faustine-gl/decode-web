import { test, expect, type Page } from "@playwright/test";
import path from "path";
import { pathToFileURL } from "url";

const pageUrl = pathToFileURL(
  path.resolve(__dirname, "../../../_bmad-output/planning/maquettes/demo/index.html"),
).href;

const ecrans = [
  "entree",
  "planning",
  "reservation",
  "seances",
  "annulation",
  "boutique",
  "fiche",
  "panier",
  "confirmation",
  "avant",
  "studio",
  "apres",
];

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl);
});

async function ecran(page: Page, id: string) {
  await page.getByTestId("choix-ecran").selectOption(id);
}

async function etat(page: Page, id: string) {
  await page.getByTestId("choix-etat").selectOption(id);
}

test("réserver une séance, puis l’annuler", async ({ page }) => {
  await ecran(page, "entree");
  await page.getByTestId("scenario-reserver").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Planning");
  await expect(page.getByTestId("places-sortie")).toContainText("2 places");
  await expect(page.getByTestId("seance-force")).toHaveText(/Complet/);
  expect(await page.getByTestId("seance-force").evaluate((node) => node.tagName)).toBe("DIV");

  await page.getByTestId("seance-sortie").click();
  await page.getByTestId("avec-paire").click();
  await expect(page.getByTestId("avec-paire")).toHaveAttribute("aria-pressed", "true");
  await page.getByTestId("sans-paire").click();
  await expect(page.getByTestId("sans-paire")).toHaveAttribute("aria-pressed", "true");
  await page.getByTestId("avec-paire").click();
  await expect(page.getByTestId("reserver")).toBeEnabled();
  await page.getByTestId("reserver").click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mes séances");
  await expect(page.getByTestId("flash")).toContainText("Place confirmée");
  await expect(page.getByTestId("etat-paire-sortie")).toContainText("Avec une paire");
  await page.getByTestId("paire-sortie").click();
  await expect(page.getByTestId("etat-paire-sortie")).toContainText("Sans paire");
  await page.getByTestId("paire-sortie").click();
  await expect(page.getByTestId("etat-paire-sortie")).toContainText("Avec une paire");
  await expect(page.getByText("Sortie longue")).toBeVisible();
  await expect(page.getByTestId("annuler-footing")).toBeDisabled();

  await page.getByTestId("annuler-sortie").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Annuler la séance");
  await page.getByTestId("confirmer-annulation").click();

  await expect(page.getByTestId("flash")).toContainText("Séance annulée");
  await expect(page.getByTestId("annuler-sortie")).toHaveCount(0);
  await page.getByTestId("nav-planning").click();
  await expect(page.getByTestId("places-sortie")).toContainText("2 places");
});

test("commander une pointure, puis annuler la commande", async ({ page }) => {
  await ecran(page, "entree");
  await page.getByTestId("scenario-acheter").click();
  for (const id of ["route", "force", "piste", "sentier", "tempo", "relais"]) {
    await expect(page.getByTestId(`tuile-${id}`)).toBeVisible();
  }

  await page.getByTestId("tuile-route").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Route");
  await expect(page.getByTestId("pointure-44")).toBeDisabled();
  await expect(page.getByTestId("pointure-42")).toHaveAttribute("data-stock", "7");
  await page.getByTestId("pointure-42").click();
  await page.getByTestId("ajouter").click();

  await expect(page.getByText("Route, pointure 42")).toBeVisible();
  await page.getByTestId("retirer-route-42").click();
  await expect(page.getByTestId("vide")).toHaveText("Le panier est vide.");

  await page.getByTestId("nav-boutique").click();
  await page.getByTestId("tuile-route").click();
  await page.getByTestId("pointure-42").click();
  await page.getByTestId("ajouter").click();
  await page.getByTestId("commander").click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Commande confirmée");
  await expect(page.getByTestId("numero-commande")).toContainText("CL-1042");
  await expect(page.getByTestId("numero-commande")).toContainText("Paiement fictif");
  await expect(page.getByText("Route, pointure 42")).toBeVisible();

  await page.getByTestId("nav-boutique").click();
  await page.getByTestId("tuile-route").click();
  await expect(page.getByTestId("pointure-42")).toHaveAttribute("data-stock", "6");

  await ecran(page, "confirmation");
  await page.getByTestId("annuler-commande").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Commande annulée");
  await expect(page.getByTestId("annuler-commande")).toHaveCount(0);

  await page.getByTestId("nav-boutique").click();
  await page.getByTestId("tuile-route").click();
  await expect(page.getByTestId("pointure-42")).toHaveAttribute("data-stock", "7");
});

test("louer une pointure, la retirer, puis annuler la location", async ({ page }) => {
  await ecran(page, "fiche");
  await expect(page.getByTestId("louer")).toBeDisabled();
  await expect(page.getByTestId("ajouter")).toBeDisabled();
  await page.getByTestId("pointure-42").click();
  const louer = page.getByTestId("louer");
  await louer.hover();
  await expect(louer).toHaveCSS("border-color", "rgb(28, 27, 25)");
  await expect(page.getByTestId("location-cours")).toContainText("Renfo");
  await louer.click();
  await expect(page.getByTestId("ligne-route-42-location")).toContainText("Location pour Renfo");
  await page.getByTestId("retirer-route-42").click();
  await expect(page.getByTestId("vide")).toHaveText("Le panier est vide.");
  await page.getByTestId("nav-boutique").click();
  await page.getByTestId("tuile-route").click();
  await page.getByTestId("pointure-42").click();
  await page.getByTestId("louer").click();
  await page.getByTestId("commander").click();
  await expect(page.getByTestId("numero-commande")).toContainText("Paiement fictif");
  await expect(page.getByText("Location pour Renfo")).toBeVisible();
  await ecran(page, "membre");
  await expect(page.getByTestId("prochaine")).toContainText("Avec Route, 42");
  await ecran(page, "confirmation");
  await page.getByTestId("annuler-commande").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Commande annulée");
  await ecran(page, "membre");
  await expect(page.getByTestId("prochaine")).toContainText("Sans paire");
  await page.getByTestId("annuler-prochaine").click();
  await page.getByTestId("confirmer-annulation").click();
  await ecran(page, "fiche");
  await page.getByTestId("pointure-42").click();
  await expect(page.getByTestId("louer")).toBeDisabled();
  await expect(page.getByTestId("ajouter")).toBeEnabled();
  await expect(page.getByTestId("location-sans-cours")).toBeVisible();
});

test("le scénario Sanity passe du jeton publié au jeton enregistré", async ({ page }) => {
  await ecran(page, "entree");
  await page.getByTestId("scenario-apparence").click();
  await expect(page.getByTestId("bandeau")).toHaveAttribute("data-jeton", "cobalt");
  await page.getByTestId("ouvrir-studio").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Studio Sanity");
  await page.getByTestId("jeton").selectOption("ink");
  await page.getByTestId("enregistrer").click();
  await expect(page.getByTestId("bandeau")).toHaveAttribute("data-jeton", "ink");
  await expect(page.getByTestId("comparaison")).toContainText("ink");

  await ecran(page, "studio");
  await page.getByTestId("jeton").selectOption("cobalt");
  await page.getByTestId("enregistrer").click();
  await expect(page.getByTestId("comparaison")).toHaveText("Même valeur qu’avant.");
});

test("les scénarios 3 et 4 restent sur l’entrée", async ({ page }) => {
  await ecran(page, "entree");
  await expect(page.getByTestId("scenario-reserver")).toContainText("Réserver une séance");
  await expect(page.getByTestId("scenario-acheter")).toContainText("Acheter à la boutique");
  await expect(page.getByTestId("scenario-prospect")).toContainText("Un prospect qui ne se perd plus");
  await expect(page.getByTestId("scenario-rapport")).toContainText("Le rapport du lundi");
  await expect(page.getByTestId("scenario-apparence")).toContainText("Modifier son site seul");

  await page.getByTestId("scenario-prospect").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Choisir un scénario");
  await expect(page.getByTestId("suite")).toContainText("formulaire de contact");

  await page.getByTestId("scenario-rapport").click();
  await expect(page.getByTestId("suite")).toContainText("rapport du lundi");
});

test("vide, chargement, erreur, et services en pause", async ({ page }) => {
  await ecran(page, "planning");
  await etat(page, "vide");
  await expect(page.getByTestId("vide")).toHaveText("Aucune séance à venir.");
  await expect(page.getByText("Sortie longue")).toHaveCount(0);

  await etat(page, "chargement");
  await expect(page.getByTestId("chargement")).toBeVisible();
  await expect(page.getByText("Sortie longue")).toHaveCount(0);

  await etat(page, "erreur");
  await expect(page.getByTestId("erreur")).toContainText("Impossible de lire la donnée.");
  await page.getByTestId("reessayer").click();
  await expect(page.getByTestId("places-sortie")).toContainText("2 places");

  await etat(page, "pause-supabase");
  await expect(page.getByTestId("pause-supabase")).toContainText("7 jours sans activité");
  await expect(page.getByText("Sortie longue")).toHaveCount(0);

  await ecran(page, "boutique");
  await expect(page.getByTestId("tuile-route")).toBeVisible();
  await expect(page.getByTestId("pause-supabase")).toContainText("Cette page reste.");

  await ecran(page, "reservation");
  await etat(page, "pause-n8n");
  await expect(page.getByTestId("pause-n8n")).toContainText("partent quand même");
  await expect(page.getByTestId("reserver")).toBeEnabled();
  await page.getByTestId("reserver").click();
  await expect(page.getByTestId("flash")).toContainText("Place confirmée");

  await ecran(page, "avant");
  await etat(page, "vide");
  await expect(page.getByTestId("vide")).toHaveText("Le document apparence n’est pas publié.");

  await ecran(page, "fiche");
  await expect(page.getByTestId("vide")).toContainText("stock 0");
});

test("chaque écran a un titre en téléphone et en ordinateur, sans prix", async ({ page }) => {
  const interdit = /€|\bprix\b|power automate|\bprêt\b|\boffres?\b/i;
  for (const format of ["telephone", "ordinateur"] as const) {
    await page.getByTestId("choix-format").selectOption(format);
    await expect(page.getByTestId("scene")).toHaveAttribute("data-format", format);
    const box = await page.getByTestId("appareil").boundingBox();
    expect(box).not.toBeNull();
    if (format === "telephone") expect(box!.width).toBeLessThan(420);
    else expect(box!.width).toBeGreaterThan(800);
    for (const id of ecrans) {
      await ecran(page, id);
      await expect(page.getByTestId("appareil").locator("h1")).toBeVisible();
      const texte = await page.getByTestId("appareil").innerText();
      expect(texte).not.toMatch(interdit);
    }
  }
});

test("le survol d’une séance change le fond", async ({ page }) => {
  await ecran(page, "planning");
  const seance = page.getByTestId("seance-sortie");
  await seance.hover();
  await expect(seance).toHaveCSS("background-color", "rgb(243, 241, 236)");
});

test("la porte est la page de salle, pas le menu des scénarios", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
  await expect(page.getByTestId("login")).toBeVisible();
  await expect(page.getByTestId("offres")).toBeVisible();
  await expect(page.getByTestId("scenario-reserver")).toHaveCount(0);
  await expect(page.getByTestId("nav-entree")).toHaveCount(0);
});

test("la salle se visite sans compte, les formules n’ont pas de prix", async ({ page }) => {
  await ecran(page, "salle");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
  await expect(page.getByTestId("login")).toHaveText("Se connecter");
  await expect(page.getByRole("img", { name: "La salle Club Ligne, en journée." })).toBeVisible();
  await expect(page.getByTestId("seance-publique-sortie")).toContainText("Sortie longue");
  const offres = page.getByTestId("offres");
  await offres.hover();
  await expect(offres).toHaveCSS("background-color", "rgb(28, 27, 25)");
  await offres.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Les formules");
  await expect(page.getByTestId("formule-séance")).toContainText("Un cours.");
  await expect(page.getByTestId("option-paire")).toContainText("une option");
  await expect(page.getByTestId("formule-carte")).toBeVisible();
  await expect(page.getByTestId("formule-abonnement")).toBeVisible();
  await expect(page.getByTestId("appareil")).not.toContainText("€");
  await page.getByTestId("retour-salle").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
  await page.getByTestId("login").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Se connecter");
  await page.getByTestId("retour-salle").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
});

test("un e-mail connu entre, un e-mail inconnu reste dehors", async ({ page }) => {
  await page.getByTestId("login").click();
  const entrer = page.getByTestId("entrer");
  await expect(entrer).toBeDisabled();
  await page.getByTestId("email").fill("autre@exemple.fr");
  await expect(entrer).toBeEnabled();
  await entrer.hover();
  await expect(entrer).toHaveCSS("background-color", "rgb(28, 27, 25)");
  await entrer.click();
  await expect(page.getByTestId("login-erreur")).toHaveText("Cet e-mail n’est pas un compte du club.");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Se connecter");
  await page.getByTestId("email").fill("lea@ligne.club");
  await page.getByTestId("entrer").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Prochaine séance");
  await expect(page.getByTestId("compte")).toHaveText("lea@ligne.club");
  await page.getByTestId("deconnexion").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
  await expect(page.getByTestId("login")).toBeVisible();
});

test("quelqu’un de connecté voit sa prochaine séance, puis les séances possibles", async ({ page }) => {
  await ecran(page, "membre");
  await expect(page.getByTestId("prochaine")).toContainText("Renfo");
  await expect(page.getByTestId("prochaine")).toContainText("Sans paire");
  await expect(page.getByTestId("possible-sortie")).toContainText("Sortie longue");
  await expect(page.getByTestId("possible-simulation")).toBeVisible();
  await expect(page.getByTestId("possible-renfo")).toHaveCount(0);
  await expect(page.getByTestId("possible-footing")).toHaveCount(0);
  await page.getByTestId("paire-renfo").click();
  await expect(page.getByTestId("prochaine")).toContainText("Avec une paire");
  await page.getByTestId("paire-renfo").click();
  await expect(page.getByTestId("prochaine")).toContainText("Sans paire");
  await page.getByTestId("possible-sortie").click();
  await expect(page.getByTestId("avec-paire")).toBeVisible();
});

test("la salle voit les inscrits, déplace ou annule, et lit les commandes", async ({ page }) => {
  await page.getByTestId("login").click();
  await page.getByTestId("email").fill("salle@ligne.club");
  await page.getByTestId("entrer").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Séances");
  await expect(page.getByTestId("compte")).toHaveText("salle@ligne.club");
  const renfo = page.getByTestId("bureau-renfo");
  await renfo.hover();
  await expect(renfo).toHaveCSS("background-color", "rgb(243, 241, 236)");
  await expect(renfo).toContainText("3 inscrits");
  await renfo.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Renfo");
  await expect(page.getByTestId("inscrit-r-renfo")).toContainText("Léa");
  await expect(page.getByTestId("autres")).toHaveText("2 autres inscrits");
  await page.getByTestId("deplacer-seance").click();
  await page.getByTestId("garder-horaire").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Renfo");
  await expect(page.getByText("Jeudi 3 décembre, 12 h 15.")).toBeVisible();
  await page.getByTestId("deplacer-seance").click();
  await page.getByTestId("horaire-ven-12").click();
  await expect(page.getByText("Vendredi 4 décembre, 12 h 15.")).toBeVisible();
  await expect(page.getByTestId("inscrit-r-renfo")).toBeVisible();
  await page.getByTestId("annuler-seance").click();
  await page.getByTestId("garder-seance-salle").click();
  await expect(page.getByText("Vendredi 4 décembre, 12 h 15.")).toBeVisible();
  await page.getByTestId("annuler-seance").click();
  await page.getByTestId("confirmer-annulation-salle").click();
  await expect(page.getByTestId("flash")).toContainText("Les inscrits perdent la place");
  await expect(page.getByTestId("bureau-renfo")).toHaveCount(0);
  await page.getByTestId("nav-commandes").click();
  await expect(page.getByTestId("vide")).toHaveText("Aucune commande.");
  await page.getByTestId("deconnexion").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Club Ligne");
});

test("une commande du membre apparaît dans le backoffice", async ({ page }) => {
  await ecran(page, "fiche");
  await page.getByTestId("pointure-42").click();
  await page.getByTestId("louer").click();
  await page.getByTestId("commander").click();
  await ecran(page, "bureau-commandes");
  await expect(page.getByTestId("commande-CL-1042")).toContainText("Location pour Renfo");
  await expect(page.getByTestId("commande-CL-1042")).toContainText("Confirmée");
  await expect(page.getByTestId("appareil")).not.toContainText("€");
});

test("déplacer une séance, ou la garder, puis l’annuler", async ({ page }) => {
  await ecran(page, "membre");
  await page.getByTestId("deplacer").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Déplacer");
  await page.getByTestId("garder-seance").click();
  await expect(page.getByTestId("prochaine")).toContainText("Renfo");
  await page.getByTestId("deplacer").click();
  await page.getByTestId("cible-sortie").click();
  await expect(page.getByTestId("prochaine")).toContainText("Sortie longue");
  await expect(page.getByTestId("possible-renfo")).toBeVisible();
  await expect(page.getByTestId("flash")).toContainText("Séance déplacée");
  await page.getByTestId("annuler-prochaine").click();
  await page.getByTestId("garder").click();
  await expect(page.getByTestId("prochaine")).toContainText("Sortie longue");
  await page.getByTestId("annuler-prochaine").click();
  await page.getByTestId("confirmer-annulation").click();
  await expect(page.getByTestId("vide")).toHaveText("Aucune séance confirmée.");
  await expect(page.getByTestId("possible-sortie")).toBeVisible();
});
