import assert from "node:assert/strict";
import test from "node:test";
import { classerErreur } from "./auth-erreur";

test("classerErreur distingue pause, quota et identifiants", () => {
  assert.equal(classerErreur({ status: 429 }), "essais");
  assert.equal(classerErreur({ code: "over_request_rate_limit" }), "essais");
  assert.equal(classerErreur({ message: "Rate limit exceeded" }), "essais");
  assert.equal(classerErreur({ name: "AuthRetryableFetchError" }), "pause");
  assert.equal(classerErreur({ status: 0 }), "pause");
  assert.equal(classerErreur({ message: "fetch failed" }), "pause");
  assert.equal(classerErreur({ message: "Failed to fetch" }), "pause");
  assert.equal(classerErreur({ message: "network error" }), "pause");
  assert.equal(classerErreur({ status: 503 }), "pause");
});

test("classerErreur distingue adresse, compte, mot de passe et confirmation", () => {
  assert.equal(classerErreur({ code: "email_address_invalid" }), "adresse");
  assert.equal(classerErreur({ message: "Email address is invalid" }), "adresse");
  assert.equal(classerErreur({ code: "user_already_exists" }), "existant");
  assert.equal(classerErreur({ message: "User already registered" }), "existant");
  assert.equal(classerErreur({ message: "already been registered" }), "existant");
  assert.equal(classerErreur({ code: "weak_password" }), "court");
  assert.equal(classerErreur({ message: "Password should be at least 8 characters" }), "court");
  assert.equal(classerErreur({ code: "email_not_confirmed" }), "confirme");
  assert.equal(classerErreur({ message: "Email not confirmed" }), "confirme");
  assert.equal(classerErreur({ code: "invalid_credentials" }), "motdepasse");
  assert.equal(classerErreur({ message: "Invalid login credentials" }), "motdepasse");
  assert.equal(classerErreur({ message: "something else" }), "echec");
});
