import { expect, test } from "@playwright/test"

test.beforeEach(async ({ request }) => {
  const response = await request.post("/api/demo/reset")
  expect(response.ok()).toBeTruthy()
})

test("réserver une séance puis annuler", async ({ page }) => {
  await page.goto("/seances/session-crossfit?pointure=43")
  await page.getByTestId("input-prenom").fill("Camille")
  await page.getByTestId("input-email").fill("camille@example.com")
  await page.getByTestId("shoe-shoe-route-43").check()
  await page.getByTestId("submit-book").click()
  await expect(page.getByTestId("booking-list")).toContainText("Force")
  await page.getByRole("button", { name: "Annuler" }).click()
  await expect(page.getByTestId("empty-bookings")).toBeVisible()
})

test("un membre garde la paire et voit le prix déduit", async ({ page }) => {
  await page.goto("/moi?email=lea@ligne.club")
  await expect(page.getByTestId("kept-price-booking-lea")).toContainText("148 €")
  await page.getByTestId("keep-booking-lea").click()
  await expect(page.getByTestId("status-booking-lea")).toHaveText("Gardée")
})

test("rendre la paire est l’inverse de la garder", async ({ page }) => {
  await page.goto("/accueil")
  await page.getByTestId("return-booking-lea").click()
  await expect(page.getByTestId("status-booking-lea")).toHaveText("Rendue")
})
