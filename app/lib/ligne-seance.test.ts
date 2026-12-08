import assert from "node:assert/strict";
import test from "node:test";
import { actionLigne } from "./ligne-seance";

const textes = { reserver: "Réserver", bientot: "Réservation bientôt disponible" };

test("une course ouvre le plan de salle", () => {
  const action = actionLigne({ id: "11111111-1111-4111-8111-111111111111", avecTapis: true }, textes);
  assert.equal(action.href, "/reserver/11111111-1111-4111-8111-111111111111");
  assert.equal(action.reserver, "Réserver");
  assert.equal(action.bientot, null);
});

test("hybride et renfo n’ont pas de lien", () => {
  const action = actionLigne({ id: "22222222-2222-4222-8222-222222222222", avecTapis: false }, textes);
  assert.equal(action.href, null);
  assert.equal(action.bientot, "Réservation bientôt disponible");
});
