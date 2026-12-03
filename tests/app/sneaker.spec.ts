import { expect, test } from "@playwright/test";

test("une couleur change la basket, ajouter au panier confirme", async ({ page }) => {
  await page.goto("/ui/sneaker");
  await expect(page.getByRole("heading", { name: "Kestrel Vapor Pace 3" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Kestrel Vapor Pace 3 in Cloud" })).toBeVisible();
  await page.getByRole("button", { name: "Onyx" }).click();
  await expect(page.getByRole("img", { name: "Kestrel Vapor Pace 3 in Onyx" })).toBeVisible();
  await page.getByRole("button", { name: "Cloud" }).click();
  await expect(page.getByRole("img", { name: "Kestrel Vapor Pace 3 in Cloud" })).toBeVisible();
  await page.getByRole("button", { name: "Size 39" }).click();
  await page.getByRole("button", { name: /ADD TO CART/ }).click();
  await expect(page.getByText("Shopping Cart Updated")).toBeVisible();
  await expect(page.getByText("Cloud · size 39")).toBeVisible();
});
