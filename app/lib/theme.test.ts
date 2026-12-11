import assert from "node:assert/strict";
import test from "node:test";
import { themePour } from "./theme";

const themes = { "/": "labo", "/reserver": "labo", "/connexion": "clair" } as const;

test("les fiches boutique suivent le thème de la boutique", () => {
  const themes = { "/": "labo" as const, "/boutique": "labo" as const, "/formules": "clair" as const, "/panier": "clair" as const };
  assert.equal(themePour("/boutique", themes, "clair"), "labo");
  assert.equal(themePour("/boutique/cadence", themes, "clair"), "labo");
  assert.equal(themePour("/boutique/rase", themes, "clair"), "labo");
  assert.equal(themePour("/formules", themes, "labo"), "clair");
  assert.equal(themePour("/panier", themes, "labo"), "clair");
  assert.equal(themePour("/", themes, "clair"), "labo");
});

test("le thème suit le préfixe, sauf la racine", () => {
  assert.equal(themePour("/", themes, "clair"), "labo");
  assert.equal(themePour("/reserver/abc?tapis=07", themes, "clair"), "labo");
  assert.equal(themePour("/connexion", themes, "labo"), "clair");
  assert.equal(themePour("/boutique", themes, "labo"), "labo");
});
