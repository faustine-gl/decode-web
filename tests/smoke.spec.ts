import { readFileSync } from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";

/**
 * Placeholder smoke — replace with a real health/home check for your app.
 * Keep at least one green path before claiming the kit "wired".
 */
test.describe("smoke", () => {
  test("la page du club répond", async ({ page }) => {
    const res = await page.goto("/");
    expect(res?.ok() || res?.status() === 304).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ligne");
  });

  test("les jetons sont dans un seul fichier neutre", async ({ page }) => {
    const css = readFileSync(path.join(process.cwd(), "app/app/tokens.css"), "utf8");
    const globals = readFileSync(path.join(process.cwd(), "app/app/globals.css"), "utf8");
    for (const name of [
      "--paper",
      "--card",
      "--ink",
      "--muted",
      "--line",
      "--action",
      "--action-hover",
      "--font-texte",
      "--font-titre",
      "--font-mono",
    ]) {
      expect(css).toContain(`${name}:`);
    }
    expect(css).toMatch(/--action:\s*#111111/i);
    expect(css).toMatch(/--action-hover:\s*#333333/i);
    expect(css).toContain("Barlow Condensed");
    expect(css).toContain("JetBrains Mono");
    const echange = css.replace("--action: #111111", "--action: #000000");
    expect(echange).toContain("--action: #000000");
    expect(echange).toContain("--action-hover:");
    expect(css).toMatch(/--action:\s*#111111/i);
    expect(globals).not.toMatch(/#[0-9a-fA-F]{3,8}/);

    await page.goto("/");
    const offres = page.getByTestId("offres");
    await expect(offres).toHaveCSS("background-color", "rgb(17, 17, 17)");
    await offres.hover();
    await expect(offres).toHaveCSS("background-color", "rgb(51, 51, 51)");
  });

  test("la connexion demande un mot de passe et garde le bouton démo", async ({ page }) => {
    await page.goto("/connexion");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Se connecter");
    await expect(page.getByTestId("entrer")).toBeDisabled();
    await expect(page.getByTestId("demo")).toBeEnabled();
    await expect(page.getByTestId("demo")).toHaveText("Essayer avec un compte démo");
  });
});
