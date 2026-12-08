import assert from "node:assert/strict";
import test from "node:test";
import { themePour } from "./theme";

const themes = { "/": "labo", "/reserver": "labo", "/connexion": "clair" } as const;

test("le thème suit le préfixe, sauf la racine", () => {
  assert.equal(themePour("/", themes, "clair"), "labo");
  assert.equal(themePour("/reserver/abc?tapis=07", themes, "clair"), "labo");
  assert.equal(themePour("/connexion", themes, "labo"), "clair");
  assert.equal(themePour("/boutique", themes, "labo"), "labo");
});
