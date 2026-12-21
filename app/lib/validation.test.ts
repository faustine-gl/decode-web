import assert from "node:assert/strict";
import test from "node:test";
import { colorisSchema, emailSchema, initialesSchema, lireNiveauFiltre, lireTypeFiltre, pointureSchema, suiteSchema, tapisSchema, urlConfirmation } from "./validation";

test("e-mail, tapis, pointure, initiales", () => {
  assert.equal(emailSchema.parse("  Lea@Ligne.club "), "lea@ligne.club");
  assert.equal(tapisSchema.parse("07"), 7);
  assert.equal(tapisSchema.safeParse("13").success, false);
  assert.equal(tapisSchema.safeParse("0").success, false);
  assert.equal(pointureSchema.parse("40"), 40);
  assert.equal(pointureSchema.safeParse("36").success, false);
  assert.equal(pointureSchema.safeParse("45").success, false);
  assert.equal(initialesSchema.safeParse("FG").success, true);
  assert.equal(initialesSchema.safeParse("").success, true);
  assert.equal(initialesSchema.safeParse("fg").success, false);
  assert.equal(initialesSchema.safeParse("ABCD").success, false);
});

test("suite : chemin interne seulement", () => {
  assert.equal(suiteSchema.safeParse("/reserver/abc?tapis=07").success, true);
  assert.equal(suiteSchema.safeParse("/").success, true);
  assert.equal(suiteSchema.safeParse("https://exemple.fr").success, false);
  assert.equal(suiteSchema.safeParse("//exemple.fr").success, false);
  assert.equal(suiteSchema.safeParse("/foo/../secret").success, false);
  assert.equal(suiteSchema.safeParse("reserver").success, false);
});

test("filtres du planning", () => {
  assert.equal(lireTypeFiltre("hybride"), "hybride");
  assert.equal(lireTypeFiltre("yoga"), "tout");
  assert.equal(lireNiveauFiltre("2"), "2");
  assert.equal(lireNiveauFiltre("9"), "tous");
});

test("urlConfirmation : site, suite et chemin interne", () => {
  assert.equal(urlConfirmation("", "/planning"), undefined);
  assert.equal(
    urlConfirmation("https://decode-vitrine.vercel.app", ""),
    "https://decode-vitrine.vercel.app/auth/confirm?next=%2Fmes-seances",
  );
  assert.equal(
    urlConfirmation("https://exemple.fr", "/reserver/abc?tapis=07&paire=oui"),
    `https://exemple.fr/auth/confirm?next=${encodeURIComponent("/reserver/abc?tapis=07&paire=oui")}`,
  );
  assert.equal(
    urlConfirmation("https://exemple.fr", "//evil.test"),
    "https://exemple.fr/auth/confirm?next=%2Fmes-seances",
  );
});

test("coloris du catalogue", () => {
  assert.equal(colorisSchema.safeParse("rase:menthe").success, true);
  assert.equal(colorisSchema.safeParse("rase:cobalt").success, true);
  assert.equal(colorisSchema.safeParse("rase:bleu").success, false);
});
