import { test, expect, type Page } from "@playwright/test";
import path from "path";
import { pathToFileURL } from "url";

const pageUrl = pathToFileURL(
  path.resolve(__dirname, "../../../_bmad-output/planning/maquettes/coulisses/index.html"),
).href;

const ecrans = [
  "ferme",
  "ouvert",
  "journal",
  "carte",
  "execution",
  "schema",
  "chiffres",
  "email-reservation",
  "email-rappel",
  "email-commande",
  "email-stock",
  "email-accuse",
  "email-prospect",
  "email-rapport",
  "email-rdv",
  "email-rdv-rappel",
];

const stocks: Record<string, Record<string, string>> = {
  route: { "38": "4", "40": "2", "42": "7", "44": "0" },
  force: { "38": "1", "40": "3", "42": "0", "44": "5" },
  piste: { "38": "6", "40": "2", "42": "2", "44": "8" },
  sentier: { "38": "0", "40": "4", "42": "1", "44": "3" },
  tempo: { "38": "9", "40": "0", "42": "4", "44": "2" },
  relais: { "38": "3", "40": "5", "42": "6", "44": "1" },
};

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl);
});

async function ecran(page: Page, id: string) {
  await page.getByTestId("choix-ecran").selectOption(id);
}

async function etat(page: Page, id: string) {
  await page.getByTestId("choix-etat").selectOption(id);
}

async function scenario(page: Page, id: string) {
  await page.getByTestId("choix-scenario").selectOption(id);
}

test("ouvrir puis fermer les coulisses de chaque scénario", async ({ page }) => {
  const phrases: Array<[string, string]> = [
    ["reserver", "n8n envoie le rappel"],
    ["acheter", "quand le stock baisse"],
    ["prospect", "demande à Resend"],
    ["rapport", "Resend porte le message"],
    ["apparence", "Sanity tient les mots"],
  ];
  for (const [id, phrase] of phrases) {
    await scenario(page, id);
    await ecran(page, "ferme");
    await expect(page.getByTestId("panneau")).toHaveCount(0);
    await expect(page.getByTestId("ferme")).toHaveText("Les coulisses sont fermées.");
    await page.getByTestId("ouvrir-coulisses").click();
    await expect(page.getByTestId("panneau")).toBeVisible();
    await expect(page.getByTestId("phrase")).toContainText(phrase);
    await expect(page.getByTestId("journal")).toBeVisible();
    await page.getByTestId("fermer-coulisses").click();
    await expect(page.getByTestId("panneau")).toHaveCount(0);
    await expect(page.getByTestId("scene")).toHaveAttribute("data-screen", "ferme");
  }
});

test("le journal en direct montre le titre, l’heure et le statut, sans nom ni e-mail", async ({ page }) => {
  await ecran(page, "journal");
  const renfo = page.getByTestId("journal-renfo");
  await expect(renfo).toContainText("Renfo");
  await expect(renfo).toContainText("12 h 15");
  await expect(renfo).toContainText("Confirmée");
  await expect(page.getByTestId("journal-footing")).toContainText("6 h 30");
  const journal = page.getByTestId("journal");
  await expect(journal).not.toContainText("@");
  await expect(journal).not.toContainText("Visiteur");
  await expect(journal).not.toContainText("exemple.fr");
  await expect(journal).toContainText("Ni nom, ni e-mail");

  await etat(page, "vide");
  await expect(page.getByTestId("vide")).toHaveText("Aucune réservation confirmée.");
  await expect(page.getByTestId("journal-renfo")).toHaveCount(0);
});

test("la carte montre la donnée réelle de la démo", async ({ page }) => {
  await ecran(page, "carte");
  await expect(page.getByTestId("carte-donnee")).toContainText("Renfo, jeudi 3 décembre, 12 h 15, confirmée.");

  await page.getByTestId("choix-techno").selectOption("medusa");
  for (const [produit, pointures] of Object.entries(stocks)) {
    for (const [pointure, stock] of Object.entries(pointures)) {
      await page.getByTestId("choix-variante").selectOption(`${produit}-${pointure}`);
      await expect(page.getByTestId("carte-donnee")).toHaveAttribute("data-stock", stock);
    }
  }

  await page.getByTestId("choix-techno").selectOption("sanity");
  await expect(page.getByTestId("carte-donnee")).toContainText("cobalt");
  await expect(page.getByTestId("bandeau")).toHaveAttribute("data-jeton", "cobalt");

  await page.getByTestId("choix-techno").selectOption("resend");
  await expect(page.getByTestId("carte-donnee")).toContainText("11 h 18");

  await page.getByTestId("choix-techno").selectOption("n8n");
  await expect(page.getByTestId("carte-donnee")).toContainText("14 h 59");

  await page.getByTestId("choix-techno").selectOption("docker");
  await expect(page.getByTestId("carte-donnee")).toHaveText("n8n répond.");

  await page.getByTestId("choix-techno").selectOption("next");
  await expect(page.getByTestId("carte-donnee")).toContainText("servie par Next.js");

  await etat(page, "vide");
  await expect(page.getByTestId("vide")).toHaveText("La donnée source est vide.");
  await expect(page.getByTestId("carte-donnee")).toHaveCount(0);
});

test("l’exécution, le schéma et les chiffres de la semaine", async ({ page }) => {
  await ecran(page, "execution");
  await expect(page.getByTestId("etape")).toHaveCount(4);
  await expect(page.getByTestId("execution")).toContainText("Footing, mardi 1 décembre, 6 h 30");
  await expect(page.getByTestId("execution")).toContainText("Un second passage le même soir n’envoie rien.");

  await page.getByTestId("choix-workflow").selectOption("rendez-vous-confirmation");
  await expect(page.getByTestId("execution")).toContainText("plus de 24 heures");
  await expect(page.getByTestId("execution")).toContainText("mercredi 2 décembre, 14 h");

  await page.getByTestId("choix-workflow").selectOption("prospect-entrant");
  await expect(page.getByTestId("execution")).toContainText("Aucun message en attente.");
  await expect(page.getByTestId("execution")).toContainText("L’accusé était déjà parti de Next.js.");

  await ecran(page, "schema");
  await expect(page.getByTestId("schema")).toContainText("temps réel du journal");
  await expect(page.getByTestId("schema")).toContainText("Docker");
  await expect(page.getByTestId("schema")).toContainText("Pas de donnée métier.");

  await ecran(page, "chiffres");
  await expect(page.getByTestId("chiffre-rendez-vous-pris")).toHaveText("1");
  await expect(page.getByTestId("chiffre-rendez-vous-annules")).toHaveText("0");
  await expect(page.getByTestId("chiffre-prospects")).toHaveText("1");
  await expect(page.getByTestId("chiffre-seances-reservees")).toHaveText("2");
  await expect(page.getByTestId("chiffre-seances-annulees")).toHaveText("0");
  await expect(page.getByTestId("chiffre-commandes")).toHaveText("0");

  await etat(page, "vide");
  for (const id of ["rendez-vous-pris", "rendez-vous-annules", "prospects", "seances-reservees", "seances-annulees", "commandes"]) {
    await expect(page.getByTestId(`chiffre-${id}`)).toHaveText("0");
  }
  await expect(page.getByTestId("vide")).toHaveText("Ce n’est pas une erreur.");
});

test("les neuf e-mails ont leur texte exact", async ({ page }) => {
  const lettres: Array<[string, string, string, string[]]> = [
    ["email-reservation", "RESEND_FROM", "Membre de démo", ["Place confirmée — Renfo", "Votre place est confirmée.", "Renfo, jeudi 3 décembre, 12 h 15."]],
    ["email-rappel", "RESEND_FROM", "Membre de démo", ["Demain — Footing", "Votre séance est demain.", "Footing, mardi 1 décembre, 6 h 30."]],
    ["email-commande", "RESEND_FROM", "Membre de démo", ["Commande CL-1042", "Votre commande est confirmée.", "CL-1042. Route, pointure 42.", "Paiement fictif, sans carte."]],
    ["email-stock", "RESEND_FROM", "DECODE_ALERT_EMAIL", ["Stock bas — Route, pointure 40", "Route, pointure 40.", "Stock 2."]],
    ["email-accuse", "RESEND_FROM", "visiteur@exemple.fr", ["Message enregistré", "Votre message est enregistré."]],
    ["email-prospect", "RESEND_FROM", "DECODE_ALERT_EMAIL", ["Nouveau message", "Nom : Visiteur de démo", "E-mail : visiteur@exemple.fr", "Je perds des contacts. Je veux voir comment un message arrive jusqu’à vous."]],
    ["email-rapport", "RESEND_FROM", "DECODE_ALERT_EMAIL", ["Rapport du lundi 30 novembre", "Semaine du 23 au 29 novembre.", "Rendez-vous pris : 3", "Rendez-vous annulés : 1", "Prospects : 2", "Réservations créées : 4", "Annulations de séances : 1", "Commandes : 2"]],
    ["email-rdv", "RESEND_FROM", "visiteur@exemple.fr", ["Rendez-vous confirmé — mercredi 2 décembre, 14 h", "Votre créneau de 30 minutes est confirmé.", "Mercredi 2 décembre, de 14 h à 14 h 30.", "/rendez-vous/annuler?jeton=demo-jeton"]],
    ["email-rdv-rappel", "RESEND_FROM", "visiteur@exemple.fr", ["Rendez-vous demain — mercredi 2 décembre, 14 h", "Votre rendez-vous est demain.", "Mercredi 2 décembre, de 14 h à 14 h 30."]],
  ];
  expect(lettres).toHaveLength(9);
  for (const [id, de, a, morceaux] of lettres) {
    await ecran(page, id);
    await expect(page.getByTestId("email-de")).toHaveText(de);
    await expect(page.getByTestId("email-a")).toHaveText(a);
    await expect(page.getByTestId("email-objet")).toHaveText(morceaux[0]);
    for (const morceau of morceaux.slice(1)) {
      await expect(page.getByTestId("email-corps")).toContainText(morceau);
    }
  }

  await scenario(page, "acheter");
  await ecran(page, "ouvert");
  await page.getByTestId("lien-email-commande").click();
  await expect(page.getByTestId("email-corps")).toContainText("CL-1042. Route, pointure 42.");
  await expect(page.getByTestId("email-corps")).not.toContainText("€");
});

test("aucune exécution, exécution en erreur, services en pause", async ({ page }) => {
  await ecran(page, "execution");
  await etat(page, "aucune");
  await expect(page.getByTestId("aucune-execution")).toHaveText("Aucune exécution.");
  await expect(page.getByTestId("etape")).toHaveCount(0);

  await etat(page, "echec");
  await expect(page.getByTestId("etape-erreur")).toContainText("Erreur");
  await expect(page.getByTestId("suite-erreur")).toContainText("reste confirmée");
  await expect(page.getByTestId("suite-erreur")).toContainText("n’est pas marqué envoyé");

  await etat(page, "pause-n8n");
  await expect(page.getByTestId("pause-n8n")).toContainText("ne répond pas");
  await expect(page.getByTestId("etape")).toHaveCount(0);

  await etat(page, "pause-supabase");
  await expect(page.getByTestId("pause-supabase")).toContainText("n’a pas besoin de Supabase");
  await expect(page.getByTestId("etape").first()).toBeVisible();

  await ecran(page, "ouvert");
  await etat(page, "pause-n8n");
  await expect(page.getByTestId("journal-renfo")).toBeVisible();
  await expect(page.getByTestId("pause-n8n")).toContainText("ne répond pas");

  await etat(page, "pause-supabase");
  await expect(page.getByTestId("pause-supabase")).toContainText("7 jours sans activité");
  await expect(page.getByTestId("journal-renfo")).toHaveCount(0);

  await ecran(page, "ferme");
  await expect(page.getByTestId("panneau")).toHaveCount(0);
  await expect(page.getByTestId("ouvrir-coulisses")).toBeEnabled();
  await expect(page.getByTestId("pause-supabase")).toHaveCount(0);

  await ecran(page, "chiffres");
  await etat(page, "pause-supabase");
  await expect(page.getByTestId("chiffre-commandes")).toHaveText("0");
  await expect(page.getByTestId("chiffre-rendez-vous-pris")).toHaveCount(0);

  await etat(page, "pause-n8n");
  await expect(page.getByTestId("pause-n8n")).toContainText("Les compteurs ne bougent plus.");
  await expect(page.getByTestId("chiffre-seances-reservees")).toHaveText("2");

  await ecran(page, "carte");
  await page.getByTestId("choix-techno").selectOption("resend");
  await etat(page, "pause-supabase");
  await expect(page.getByTestId("carte-donnee")).toHaveCount(0);

  await page.getByTestId("choix-techno").selectOption("medusa");
  await expect(page.getByTestId("carte-donnee")).toContainText("stock");

  await page.getByTestId("choix-techno").selectOption("docker");
  await etat(page, "pause-n8n");
  await expect(page.getByTestId("carte-donnee")).toHaveCount(0);

  await ecran(page, "email-rappel");
  await expect(page.getByTestId("email-corps")).toHaveCount(0);

  await ecran(page, "email-commande");
  await expect(page.getByTestId("email-corps")).toContainText("sans carte");
  await expect(page.getByTestId("pause-n8n")).toContainText("Next.js");

  await ecran(page, "schema");
  await expect(page.getByTestId("schema")).toContainText("Docker");
  await expect(page.getByTestId("pause-n8n")).toContainText("Le schéma reste.");

  await ecran(page, "journal");
  await etat(page, "chargement");
  await expect(page.getByTestId("chargement")).toBeVisible();
  await expect(page.getByText("Renfo")).toHaveCount(0);

  await etat(page, "erreur");
  await expect(page.getByTestId("erreur")).toContainText("Impossible de lire la donnée.");
  await page.getByTestId("reessayer").click();
  await expect(page.getByTestId("journal-renfo")).toBeVisible();
});

test("chaque écran tient en téléphone et en ordinateur, sans prix ni Power Automate", async ({ page }) => {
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

test("le survol du bouton ouvrir passe le fond à l’encre", async ({ page }) => {
  await ecran(page, "ferme");
  await etat(page, "normal");
  const bouton = page.getByTestId("ouvrir-coulisses");
  await bouton.hover();
  await expect(bouton).toHaveCSS("background-color", "rgb(28, 27, 25)");
});
