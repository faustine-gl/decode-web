import { expect, test } from "@playwright/test";

function cible(location: string | undefined, baseURL: string) {
  return new URL(location || "/", baseURL);
}

function hoteLocal(url: URL) {
  return url.hostname === "127.0.0.1" || url.hostname === "localhost";
}

test("/auth/confirm sans paramètre ramène à la connexion", async ({ request, baseURL }) => {
  const reponse = await request.get("/auth/confirm", { maxRedirects: 0 });
  expect([302, 303, 307, 308]).toContain(reponse.status());
  const url = cible(reponse.headers().location, baseURL!);
  expect(hoteLocal(url)).toBe(true);
  expect(url.port).toBe(new URL(baseURL!).port);
  expect(url.pathname).toBe("/connexion");
  expect(["pause", "lien"]).toContain(url.searchParams.get("erreur"));
});

test("un type hors liste blanche ramène à erreur=lien", async ({ request, page, baseURL }) => {
  const reponse = await request.get("/auth/confirm?token_hash=x&type=magiclink", { maxRedirects: 0 });
  expect([302, 303, 307, 308]).toContain(reponse.status());
  const url = cible(reponse.headers().location, baseURL!);
  expect(hoteLocal(url)).toBe(true);
  expect(url.pathname).toBe("/connexion");
  expect(url.searchParams.get("erreur")).toBe("lien");

  await page.goto("/connexion?erreur=lien");
  await expect(page.getByTestId("login-erreur")).toHaveText(
    "Ce lien a expiré ou a déjà servi. Demandez un nouvel e-mail de confirmation.",
  );
});

test("next=//evil.test ne redirige jamais hors du site", async ({ request, page, baseURL }) => {
  const reponse = await request.get("/auth/confirm?token_hash=x&type=email&next=//evil.test", { maxRedirects: 0 });
  expect([302, 303, 307, 308]).toContain(reponse.status());
  const url = cible(reponse.headers().location, baseURL!);
  expect(hoteLocal(url)).toBe(true);
  expect(url.hostname).not.toBe("evil.test");
  expect(url.href).not.toContain("evil.test");

  await page.goto("/auth/confirm?token_hash=x&type=email&next=//evil.test");
  const finale = new URL(page.url());
  expect(hoteLocal(finale)).toBe(true);
  expect(page.url()).not.toContain("evil.test");
});
