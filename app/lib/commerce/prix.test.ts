import assert from "node:assert/strict";
import test from "node:test";
import { catalogue, libelleColoris, personnaliser } from "../../content/club-ligne/catalogue";
import { formules } from "../../content/club-ligne/formules";
import { site } from "../../content/club-ligne/site";
import { themePour } from "../theme";
import { euros, montantLigne } from "./prix";

test("la grille de démo tient dans les bornes décidées", () => {
  const rase = catalogue.modeles[0];
  assert.equal(rase.slug, "rase");
  assert.equal(rase.prixAchat, 129);
  assert.equal(rase.prixInitiales, 15);
  assert.equal(rase.prixLocation, 12);
  assert.equal(rase.coloris.length, 8);
  assert.equal(rase.coloris[0].id, "menthe");
  assert.equal(rase.coloris.at(-1)?.id, "cobalt");
  assert.equal(catalogue.modeles.some((modele) => modele.slug === "cobalt" || modele.nom === "Cobalt"), false);

  for (const modele of catalogue.modeles) {
    assert.ok(modele.prixLocation >= 8 && modele.prixLocation <= 12);
    assert.notEqual(modele.coloris[0].id, "cobalt");
  }
  for (const modele of catalogue.modeles.slice(1)) {
    assert.equal(modele.coloris.length, 4);
    assert.ok(modele.prixAchat >= 109 && modele.prixAchat <= 159);
    assert.equal(modele.prixInitiales, 0);
  }

  assert.deepEqual(
    formules.map((formule) => formule.prix),
    [12, 100, 79],
  );
  assert.equal(euros(129), "129\u00a0€");
});

test("les initiales n’ajoutent 15 € qu’à l’achat menthe", () => {
  assert.equal(montantLigne({ slug: "rase", mode: "achat", quantite: 1, initiales: "FG", coloris: "menthe" }), 144);
  assert.equal(montantLigne({ slug: "rase", mode: "achat", quantite: 2, initiales: "", coloris: "menthe" }), 258);
  assert.equal(montantLigne({ slug: "rase", mode: "location", quantite: 1, initiales: "FG", coloris: "menthe" }), 12);
  assert.equal(montantLigne({ slug: "rase", mode: "achat", quantite: 1, initiales: "FG", coloris: "cobalt" }), 129);
  assert.equal(montantLigne({ slug: "socle", mode: "achat", quantite: 1, initiales: "", coloris: "violet-orange" }), 109);
  assert.equal(personnaliser.coloris, "menthe");
});

test("le nombre de coloris se dit en toutes lettres", () => {
  assert.equal(libelleColoris(1), "Un coloris.");
  assert.equal(libelleColoris(4), "Quatre coloris.");
  assert.equal(libelleColoris(8), "Huit coloris.");
});

test("la boutique est en Labo, formules et panier en Clair", () => {
  assert.equal(themePour("/formules", site.themesParRoute, site.themeParDefaut), "clair");
  assert.equal(themePour("/boutique", site.themesParRoute, site.themeParDefaut), "labo");
  assert.equal(themePour("/boutique/rase", site.themesParRoute, site.themeParDefaut), "labo");
  assert.equal(themePour("/panier", site.themesParRoute, site.themeParDefaut), "clair");
  assert.equal(themePour("/", site.themesParRoute, site.themeParDefaut), "labo");
  assert.equal(themePour("/planning", site.themesParRoute, site.themeParDefaut), "labo");
});
