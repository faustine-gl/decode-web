---
last_mapped_commit: 68a339646c08e8ee827b32db22ea0f65823151ec
last_mapped_at: 2026-12-02
---
# Testing Patterns

**Analysis Date:** 2026-12-02

## Test Framework

**Runner:**

- Playwright, `@playwright/test` `^1.64.1` (root `package.json`). This is the only runner `npm test` invokes.
- Config: `playwright.config.ts`
- `testDir`: `./tests`
- `fullyParallel: false`, `workers: 1`
- `forbidOnly: !!process.env.CI`
- `retries`: `2` when `CI` is set, otherwise `0`
- `reporter`: `"list"`
- `use.baseURL`: `process.env.PLAYWRIGHT_BASE_URL` or `http://127.0.0.1:3000`
- `use.trace`: `"on-first-retry"`
- One project: `chromium` with `devices["Desktop Chrome"]`. No Firefox, WebKit, or mobile project.
- `webServer`: `npm run dev --prefix web`, same URL, `timeout: 120_000`, `reuseExistingServer: !process.env.CI`, `env: { DEMO_RESET: "1" }`. That flag opens `POST /api/demo/reset` (`web/src/app/api/demo/reset/route.ts`).
- Node on CI is 22 (`.github/workflows/ci.yml`).

**Assertion Library:**

- `expect` from `@playwright/test` for every product spec.
- `node:test` plus `node:assert/strict` exist only inside the vendored skill `.agents/skills/avoid-ai-design/scripts/detect.test.mjs`. That file is not part of `npm test`. Do not copy it as the app test style.

**Run Commands:**

```bash
npm test                                      # all Playwright tests (root)
npm run test:smoke                            # tests/smoke.spec.ts only
npm run test:ui                               # Playwright UI mode
npm run test:report                           # open the last HTML report
npx playwright test tests/reservation.spec.ts # one product spec
npx playwright test tests/parity/l0-5 --project=chromium
```

Root scripts are in `package.json`. There is no coverage script, no watch script, and no unit-test script. `web/package.json` has `dev`, `build`, `start`, and `lint` only.

Set `PLAYWRIGHT_BASE_URL` when the app is not on `http://127.0.0.1:3000`. `.agents/skills/playwright-cli/SKILL.md` says the same: do not hard-code a product host in that skill. Optional CLI exploration (`playwright-cli open`) is not the regression suite; committed specs are.

## Test File Organization

**Location:**

- Separate from `web/src`. No `*.test.ts` and no `*.spec.ts` under `web/`.
- `docs/TESTING.md` says pure logic may live next to source as `*.test.ts`. The repo has zero of those files and no runner for them. Until a unit runner is added to the root `package.json`, cover logic through Playwright against the running app, or add the runner in the same change that adds the first unit file.
- Maquette parity is HTML opened by file URL, not the Next server. The spec resolves the file itself.

**Naming:**

- `tests/smoke.spec.ts` — delivery gate.
- `tests/reservation.spec.ts` — product gestures on the Next app.
- `tests/parity/<slug>/<geste>.spec.ts` — one directory per epic or story. Current slugs: `l0-5`, `l0-6`. Filenames: `demo-gestes.spec.ts`, `coulisses-gestes.spec.ts`.
- Do not overwrite another lane’s directory (`.cursor/rules/parallel-builds.mdc`, `docs/TESTING.md`).

**Structure:**

```
tests/
├── smoke.spec.ts
├── reservation.spec.ts
└── parity/
    ├── l0-5/demo-gestes.spec.ts
    └── l0-6/coulisses-gestes.spec.ts
```

Maquette targets (not specs): `_bmad-output/planning/maquettes/demo/index.html`, `_bmad-output/planning/maquettes/coulisses/index.html`.

## Test Structure

**Suite Organization:**

Product smoke uses `test.describe`. Product behavior and parity specs use top-level `test(...)`. Titles are French and name the gesture and the inverse.

```typescript
import { test, expect } from "@playwright/test";

test.describe("smoke", () => {
  test("la page du club répond", async ({ page }) => {
    const res = await page.goto("/");
    expect(res?.ok() || res?.status() === 304).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ligne");
  });
});
```

```typescript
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
```

Parity opens the maquette once per test, then drives `data-testid` controls. Helpers take `(page, id)`:

```typescript
import { test, expect, type Page } from "@playwright/test";
import path from "path";
import { pathToFileURL } from "url";

const pageUrl = pathToFileURL(
  path.resolve(__dirname, "../../../_bmad-output/planning/maquettes/demo/index.html"),
).href;

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl);
});

async function ecran(page: Page, id: string) {
  await page.getByTestId("choix-ecran").selectOption(id);
}

async function etat(page: Page, id: string) {
  await page.getByTestId("choix-etat").selectOption(id);
}
```

`tests/parity/l0-6/coulisses-gestes.spec.ts` adds `scenario(page, id)` on `choix-scenario`. Copy that helper style for a new maquette spec. Resolve the HTML from the spec file with `path.resolve(__dirname, …)`. Do not fetch the maquette through `baseURL`.

**Patterns:**

- Setup for the Next app: `test.beforeEach` POSTs `/api/demo/reset` and expects `response.ok()`. Call this in every spec that writes a booking. The seed comes back from `createSeed()` in `web/src/lib/seed.ts`. Smoke does not reset; it only loads `/`.
- Setup for maquettes: `beforeEach` does `page.goto(pageUrl)` and nothing else. State changes are in-page; the next test reloads the file.
- Teardown: none. No `test.afterEach`, no `test.afterAll`. The next `beforeEach` is the reset. Leave it that way. Workers are 1, so tests in one file run in order, but each Next test still resets so order is not the contract.
- Assertions: `await expect(locator).toBeVisible()`, `toHaveText`, `toContainText`, `toHaveAttribute`, `toHaveCount`, `toBeEnabled`, `toBeDisabled`, `toHaveCSS`. Use `expect(value).toBe`, `toBeTruthy`, `not.toBeNull`, `toHaveLength`, `not.toMatch` for non-locator values.
- Prefer `getByTestId` for product controls. The ids are listed in `.planning/codebase/CONVENTIONS.md` and implemented in `web/src/components/booking-card.tsx`, `web/src/app/page.tsx`, `web/src/app/moi/page.tsx`, and `web/src/app/seances/[id]/page.tsx`.
- `getByRole` is for the heading check in `tests/smoke.spec.ts` and for the Annuler button in `tests/reservation.spec.ts` (`getByRole("button", { name: "Annuler" })`). Maquette specs use `getByRole("heading", { level: 1 })` for the screen title and `getByText` for a sentence that has no test id.
- A behavioral story covers the gesture and the inverse (`.cursor/rules/story-gate.mdc`, `docs/TESTING.md`). `tests/reservation.spec.ts` does that: book then cancel; keep the pair (`keep-booking-lea` → status « Gardée »); return is the inverse (`return-booking-lea` → « Rendue »). New product specs need both directions in the same file or in the same parity slug.
- Maquette specs also walk empty, loading, error, and paused-service states (`etat(page, "vide" | "chargement" | "erreur" | "pause-supabase" | "pause-n8n")` in `tests/parity/l0-5/demo-gestes.spec.ts`). Copy that when the story names those states.
- Viewport checks in parity specs select `choix-format` `telephone` or `ordinateur`, read `appareil`’s bounding box, and assert width `< 420` or `> 800`. They also reject copy matching `/€|\bprix\b|power automate|\bprêt\b|\boffres?\b/i`. Keep that ban on maquette specs that claim « sans prix ».
- Hover: `locator.hover()` then `toHaveCSS("background-color", "rgb(…)")`. Demo planning row expects `rgb(243, 241, 236)`. Coulisses open button expects `rgb(28, 27, 25)`. Assert the computed color the maquette actually sets.

## Mocking

**Framework:** Not used. No `page.route`, no request mocks, no module mocks, no `test.skip`, no `test.only` under `tests/`.

**Patterns:**

Do not add a mock for the file store. Reset it:

```typescript
test.beforeEach(async ({ request }) => {
  const response = await request.post("/api/demo/reset")
  expect(response.ok()).toBeTruthy()
})
```

`playwright.config.ts` sets `DEMO_RESET=1` on the dev server. If that env is missing, the route returns 404 with body `disabled` and this `beforeEach` fails. That is the signal. Do not catch it.

Maquette specs do not call the API. They click `scenario-*` and `selectOption` on the static page.

**What to Mock:**

- Nothing in the current suite. A network call the app does not make should stay unstubbed.

**What NOT to Mock:**

- `web/src/lib/orders.ts`, `web/src/lib/store.ts`, or `web/data/runtime.json`. The reset endpoint is the fixture.
- Member detection. Use the seeded address `lea@ligne.club` (member, booking `booking-lea` on `session-course-passee`) or a fresh address such as `camille@example.com` (trial price).
- Time. The seed builds sessions with `atDay` in `web/src/lib/seed.ts` relative to the machine clock. A past session is `session-course-passee` (`atDay(-1, 7)`). Upcoming sessions are `session-crossfit`, `session-course`, `session-hyrox`. Do not freeze the clock; pick those ids.
- The Next server. Let `webServer` boot it. Maquettes are the exception: `page.goto` a `file:` URL.

## Fixtures and Factories

**Test Data:**

The fixture is `createSeed()` in `web/src/lib/seed.ts`, written to `STORE_PATH` or `web/data/runtime.json` by `resetDemo()` in `web/src/lib/store.ts`. Tests depend on these rows:

| Id / email | Role in specs |
|---|---|
| `lea@ligne.club` / Léa | Member. `tests/reservation.spec.ts` opens `/moi?email=lea@ligne.club`. |
| `booking-lea` on `session-course-passee`, shoe `shoe-route-42` | Past session still `reserved`, so keep/return show. Kept price text includes `148 €` (`16000 - 1200` cents). |
| `session-crossfit` « Force », capacity 10, future | Book path with `?pointure=43`. |
| `shoe-route-43` | Radio `shoe-shoe-route-43` for that booking. |
| `session-hyrox` capacity 1, `booking-hyrox-plein` / `noah@ligne.club` | Seeded full session. Not asserted yet. Use it for a « complet » spec. |
| `camille@example.com` | Not a member. Created inside the book-then-cancel test. |

Maquette fixtures are in the HTML, not in `seed.ts`. Specs pin them: stock map in `tests/parity/l0-6/coulisses-gestes.spec.ts` (`stocks`), nine email bodies in `lettres`, screen id lists `ecrans`. When a maquette string changes, update the spec that quotes it. Product specs should not quote those maquette sentences.

**Location:**

- App seed: `web/src/lib/seed.ts`
- Reset: `web/src/lib/store.ts` `resetDemo`, exposed by `web/src/lib/orders.ts`, called from `web/src/app/api/demo/reset/route.ts`
- No `tests/fixtures` directory. No factory helpers. Build a new case by resetting, then driving the UI, as `tests/reservation.spec.ts` does.
- Parity constants (`ecrans`, `stocks`, `lettres`, `pageUrl`) stay at the top of the spec file.

## Coverage

**Requirements:** None enforced. No Istanbul, c8, or Playwright coverage config. CI does not fail on a coverage number.

**View Coverage:**

```bash
# Not configured. Do not invent a coverage command.
npm test
npm run test:smoke
```

CI budget is in `.github/workflows/ci.yml` and `docs/TESTING.md`:

| Trigger | Job | Command |
|---|---|---|
| `push` to `main`, `pull_request` | Smoke, 10 min | `npx playwright test tests/smoke.spec.ts` |
| `schedule` Monday 04:00 UTC | Full, 45 min | `npx playwright test` |
| `workflow_dispatch` | Smoke or Full | `inputs.suite` |

Both jobs `npm ci` at the root and `npm ci --prefix web`, then `npx playwright install chromium --with-deps`. Concurrency group `ci-${{ github.workflow }}-${{ github.ref }}-${{ github.event_name }}` cancels in progress. The workflow passes `PLAYWRIGHT_BASE_URL` from the repo variable `vars.PLAYWRIGHT_BASE_URL`. Locally the config falls back to `http://127.0.0.1:3000` and starts `web`.

What the suite actually exercises:

- `tests/smoke.spec.ts`: `/` returns ok or 304, `h1` contains « Ligne ».
- `tests/reservation.spec.ts`: book CrossFit then cancel; member keep; desk return.
- `tests/parity/l0-5/demo-gestes.spec.ts`: maquette demo — book/cancel, shop order/cancel, Sanity token, scenarios 3 and 4 stay on the entry, empty/loading/error/pause, both formats, hover.
- `tests/parity/l0-6/coulisses-gestes.spec.ts`: maquette coulisses — open/close, journal without name or email, data card, execution/schema/counts, nine emails, failure and pause states, both formats, hover.

Gaps to treat as untested, not as a reason to skip a new spec: validation errors (`erreur` query), full Hyrox session, non-member price, `POST /api/demo/reset` when `DEMO_RESET` is unset, and every pure function (`euro`, `keptPriceCents`, `spotsLeft`) without a browser. A change to those paths needs a new assertion. Story gate still requires a test of the gesture and the inverse for any new behavior.

## Test Types

**Unit Tests:**

- Not running. `docs/TESTING.md` reserves them for pure logic, parsers, and authz helpers, colocated as `*.test.ts` or the project runner. There is no authz module and no colocated test.
- `euro` and `keptPriceCents` (`web/src/lib/money.ts`) and the guards in `book` / `cancelBooking` / `decide` (`web/src/lib/orders.ts`) are the pure pieces. Today they are only reached if a browser spec hits them. The keep spec checks the formatted deduction (`148 €`) through the UI, which locks `keptPriceCents` plus `euro`.

**Integration Tests:**

- `tests/reservation.spec.ts` is the integration layer: HTTP reset, Server Actions, file store, and the rendered pages. It uses the real `web` dev server from `webServer`. One Chromium worker. No database service. `STORE_PATH` is unset, so the server writes `web/data/runtime.json` under `web/` (`filePath` in `web/src/lib/store.ts`).
- Do not point this spec at the maquette. Do not point parity specs at `baseURL`.

**E2E Tests:**

- Playwright is the e2e runner. Two targets:
  1. Next app on `baseURL` — `tests/smoke.spec.ts`, `tests/reservation.spec.ts`.
  2. Static maquettes via `file:` — `tests/parity/**`.
- No screenshot snapshots (`toHaveScreenshot` is unused). No visual diff tool. Color checks are `toHaveCSS` on one node.

## Common Patterns

**Async Testing:**

Every test callback is `async`. Await navigation, clicks, and `expect(locator)`.

```typescript
test("un membre garde la paire et voit le prix déduit", async ({ page }) => {
  await page.goto("/moi?email=lea@ligne.club")
  await expect(page.getByTestId("kept-price-booking-lea")).toContainText("148 €")
  await page.getByTestId("keep-booking-lea").click()
  await expect(page.getByTestId("status-booking-lea")).toHaveText("Gardée")
})
```

```typescript
test("rendre la paire est l’inverse de la garder", async ({ page }) => {
  await page.goto("/accueil")
  await page.getByTestId("return-booking-lea").click()
  await expect(page.getByTestId("status-booking-lea")).toHaveText("Rendue")
})
```

Loops in parity specs `await` each step. Do not `Promise.all` clicks. `workers: 1` and `fullyParallel: false` are intentional; do not raise them to speed a spec that shares `runtime.json`.

Server actions answer with a redirect. Assert the page you land on (`booking-list`, `status-*`, `empty-bookings`), not the POST response. The only direct HTTP assertion is `request.post("/api/demo/reset")`.

**Error Testing:**

App errors are redirects to `?erreur=` and a `role="alert"` paragraph (`web/src/lib/actions.ts`, session / moi / accueil pages). No product spec asserts that paragraph yet. When you add one, drive the UI (or the form) until the guard in `web/src/lib/orders.ts` returns `{ error }`, then:

```typescript
await expect(page.getByRole("alert")).toHaveText("Cette séance est complète.")
```

Use the French string the server returns. Do not assert a status code on a Server Action navigation.

Maquette error and empty states are already specified. Follow this shape:

```typescript
await ecran(page, "planning");
await etat(page, "vide");
await expect(page.getByTestId("vide")).toHaveText("Aucune séance à venir.");
await expect(page.getByText("Sortie longue")).toHaveCount(0);

await etat(page, "erreur");
await expect(page.getByTestId("erreur")).toContainText("Impossible de lire la donnée.");
await page.getByTestId("reessayer").click();
await expect(page.getByTestId("places-sortie")).toContainText("2 places");
```

Disabled controls: `toBeDisabled()` / `toBeEnabled()` (full session row is a `DIV`, not a link, in the demo maquette; the product book button uses the `disabled` attribute when `shoes.length === 0`).

Negative copy checks use `not.toContainText` and `not.toMatch` (journal hides `@`, maquettes hide `€` and « Power Automate »).

**Adding a spec:**

1. Product gesture on Next: extend `tests/reservation.spec.ts` or add `tests/<geste>.spec.ts` with the same `beforeEach` reset, no semicolons if you match `reservation.spec.ts`, semicolons if you match `tests/smoke.spec.ts`. Prefer `getByTestId`. Seed ids come from `web/src/lib/seed.ts`.
2. Maquette or story lane: add `tests/parity/<slug>/<geste>.spec.ts` with semicolons, a `pageUrl` from `__dirname`, `beforeEach` goto, and `ecran` / `etat` helpers if the page has those selects. Do not edit another slug’s file.
3. Run the file: `npx playwright test <path> --project=chromium`. The delivery gate stays `npm run test:smoke`. A new product behavior is not covered by smoke alone; smoke only checks that `/` renders « Ligne ».

---

*Testing analysis: 2026-12-02*
