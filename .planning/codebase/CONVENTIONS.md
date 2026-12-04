---
last_mapped_commit: 68a339646c08e8ee827b32db22ea0f65823151ec
last_mapped_at: 2026-12-02
---
# Coding Conventions

**Analysis Date:** 2026-12-02

## Naming Patterns

**Files:**

- App modules under `web/src` use lowercase kebab-case or a single English word. Components: `web/src/components/booking-card.tsx`, `web/src/components/shell.tsx`. Domain modules: `web/src/lib/orders.ts`, `web/src/lib/money.ts`, `web/src/lib/format.ts`, `web/src/lib/actions.ts`, `web/src/lib/store.ts`, `web/src/lib/seed.ts`, `web/src/lib/types.ts`. Copy maps: `web/src/content/habit.ts`.
- Routes are French, unaccented, App Router folders: `web/src/app/page.tsx` (séances), `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`, `web/src/app/api/demo/reset/route.ts`.
- Playwright specs use `*.spec.ts`. Product flows sit in `tests/`. Maquette parity sits in `tests/parity/<slug>/` (`tests/parity/l0-5/demo-gestes.spec.ts`, `tests/parity/l0-6/coulisses-gestes.spec.ts`). Do not add `*.test.ts` next to app source until a unit runner exists (see `docs/TESTING.md`; none is wired today).
- Config files keep their tool names: `playwright.config.ts`, `web/eslint.config.mjs`, `web/tsconfig.json`, `web/next.config.ts`.

**Functions:**

- Use camelCase English verbs: `listSessions`, `getSession`, `shoesForSize`, `bookingsForEmail`, `deskList`, `cancelBooking`, `keptPriceCents`, `createSeed`, `sessionEnd`, `spotsLeft`, `availableShoes`, `memberByEmail`.
- Server actions end in `Action`: `bookAction`, `cancelAction`, `decideAction` in `web/src/lib/actions.ts`.
- React components are PascalCase: `Shell`, `BookingCard`, and file-local `PointureLink` in `web/src/app/seances/[id]/page.tsx`.
- Playwright helpers in parity specs are short French verbs: `ecran`, `etat`, `scenario` in `tests/parity/l0-5/demo-gestes.spec.ts` and `tests/parity/l0-6/coulisses-gestes.spec.ts`.

**Variables:**

- camelCase. Booleans read as predicates: `member`, `full`, `ended`, `canDecide`, `canCancel`.
- Money fields end in `Cents` and store integers: `trialPriceCents`, `memberPriceCents`, `loanPriceCents`, `buyPriceCents`, `sessionPriceCents`. Display goes through `euro()` in `web/src/lib/money.ts`. Do not store euros as floats.
- Stable seed ids are kebab-case nouns: `session-crossfit`, `shoe-route-43`, `booking-lea` in `web/src/lib/seed.ts`. Runtime booking ids are `` `booking-${Date.now()}` `` in `web/src/lib/orders.ts`.
- Query keys stay short and French where the UI already uses them: `erreur`, `pointure`, `email`.

**Types:**

- PascalCase `type` aliases, not interfaces, not enums. Unions of string literals for closed sets. See `Practice`, `BookingStatus`, `Session`, `Shoe`, `Booking`, `Member`, `Db` in `web/src/lib/types.ts`.
- View models extend the stored row: `SessionRow` and `BookingView` in `web/src/lib/orders.ts`.
- Discriminated results use a literal: `{ error: string } | { booking: Booking }` and `{ error: string } | { ok: true }`. Narrow with `"error" in result` (`web/src/lib/actions.ts`). Write `{ ok: true as const }` so the union does not widen.
- Frozen copy objects use `as const`: `habit` and `practiceLabel` in `web/src/content/habit.ts`.

## Code Style

**Formatting:**

- Prettier is not configured. Biome is not configured. There is no `.editorconfig`. Match the file you are editing.
- `web/src/**/*.ts` and `web/src/**/*.tsx`: no semicolons, double quotes, 2-space indent, trailing commas on multiline literals, arguments, and union members (`web/src/lib/types.ts`, `web/src/lib/seed.ts`).
- `playwright.config.ts`, `web/eslint.config.mjs`, `web/next.config.ts`, `tests/smoke.spec.ts`, and `tests/parity/**/*.spec.ts`: semicolons, double quotes, 2-space indent.
- `tests/reservation.spec.ts` omits semicolons. Keep it that way when you edit it. New specs under `tests/parity/<slug>/` use semicolons, like `tests/parity/l0-5/demo-gestes.spec.ts`.
- `web/next.config.ts` imports Node with the `node:` prefix (`node:path`, `node:url`). `web/src/lib/store.ts` imports `fs` and `path` without that prefix. Match the file.
- TypeScript is strict (`web/tsconfig.json`: `"strict": true`, `"noEmit": true`, `"jsx": "react-jsx"`). Do not introduce `any`. No `any` appears under `web/src`.
- UI copy is French, including apostrophes as in `web/src/lib/orders.ts` (`"L’e-mail n’est pas valide."`). Identifiers stay English. Route folders stay unaccented (`seances`).

**Linting:**

- ESLint 9 flat config only, and only for the Next app: `web/eslint.config.mjs`.
- Extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` (`eslint-config-next` 16.4.6, Next 16.4.6).
- Ignores `.next/**`, `out/**`, `build/**`, `next-env.d.ts`.
- Run from `web/`: `npm run lint` (`eslint`). The repo root `package.json` has no lint script. CI (`.github/workflows/ci.yml`) does not run ESLint.
- No custom rules beyond the Next presets. Do not add a second linter.

**UI rules that bind code:**

- Design tokens live only in `web/src/app/globals.css` `:root`: `--paper`, `--paper-2`, `--ink`, `--muted`, `--line`, `--signal`, plus font variables `--font-display` and `--font-sans` set in `web/src/app/layout.tsx` (Newsreader, Public Sans). Components reference classes, not raw colors.
- Reuse these classes before adding one: `site`, `bar`, `brand`, `nav`, `lede`, `muted`, `practices`, `timetable`, `row`, `tag`, `stack`, `choices`, `choice`, `quiet`, `alert`, `card`, `actions`, `price`. Hover, empty, and disabled already exist (`.row:hover`, `.choice:hover`, `button:hover`, `button.quiet:hover`, `button:disabled`, `.alert`).
- Tailwind 4 is loaded as a CSS loader in `web/next.config.ts` (`@tailwindcss/turbopack`). Product components do not use utility classes. Add a class in `web/src/app/globals.css` instead of a one-off `className="bg-…"`.
- No emoji in chrome. No icon library is imported. `.cursor/rules/story-gate.mdc` blocks a feature that needs a new icon or a hard-coded color until the story names an existing icon or « sans interface », and an existing token.
- No `"use client"` module exists. Pages are async Server Components. Mutations go through `"use server"` in `web/src/lib/actions.ts`.

## Import Organization

**Order:**

1. Directive, when the file is a server action: `"use server"` is the first line of `web/src/lib/actions.ts`.
2. On store-backed pages, `export const instant = false` is the first statement, before imports. Required on `web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, and `web/src/app/accueil/page.tsx`. `web/src/app/layout.tsx` and `web/src/app/api/demo/reset/route.ts` do not export it. `readDb` and `changeDb` in `web/src/lib/store.ts` `await connection()` from `next/server`, and `web/next.config.ts` sets `cacheComponents: true`. Keep both when a page reads the file store.
3. External packages: `react` type imports, then `next/*`, then Node builtins.
4. `@/` aliases: `@/content/habit`, then `@/components/…`, then `@/lib/…`.
5. Relative imports inside `web/src/lib` (`./money`, `./store`, `./orders`). Do not alias a sibling in `lib`.
6. Type-only imports last, or inline with `type`: `import type { BookingView } from "@/lib/orders"` in `web/src/components/booking-card.tsx`; `import { test, expect, type Page } from "@playwright/test"` in parity specs.

Example from `web/src/components/shell.tsx`:

```tsx
import type { ReactNode } from "react"
import Link from "next/link"
import { habit } from "@/content/habit"
```

Example from a store-backed page (`web/src/app/moi/page.tsx`):

```tsx
export const instant = false

import { habit } from "@/content/habit"
import { BookingCard } from "@/components/booking-card"
import { Shell } from "@/components/shell"
import { bookingsForEmail } from "@/lib/orders"
```

**Path Aliases:**

- `@/*` maps to `web/src/*` (`web/tsconfig.json`). Use it from `web/src/app` and `web/src/components`.
- Playwright and `web/src/lib` do not use the alias. Specs import `@playwright/test` and, for maquettes, `path` plus `pathToFileURL` from `url`.
- No other aliases.

## Error Handling

**Patterns:**

- Domain functions return a result. They do not throw for business rules. `book`, `cancelBooking`, and `decide` in `web/src/lib/orders.ts` return `{ error: string }` with a French sentence, or the success arm.
- Validate before mutating, and return on the first failure: empty first name, email missing `@` or `.`, unknown session, session already ended (`sessionEnd`), no spots (`spotsLeft`), shoe no longer in `availableShoes`. Same shape for cancel and keep/return.
- Server actions in `web/src/lib/actions.ts` do not render the error. On `"error" in result` they `redirect` with `erreur` set via `encodeURIComponent`. Success calls `revalidatePath("/", "layout")` then `redirect` to `/moi?email=…` or `/accueil`.
- Pages read `searchParams.erreur` and render `<p className="alert" role="alert">`. See `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`. Empty lists use `className="alert"` without `role="alert"` (`empty-bookings` on `/moi`, « Aucune séance à venir. » on `/`, « Aucune réservation. » on `/accueil`, « Plus de paire en {size}. » on the session form).
- Unknown session: `notFound()` from `next/navigation` in `web/src/app/seances/[id]/page.tsx` when `getSession` returns null. `getSession` and `toView` return `null` rather than throwing when a row is missing.
- Demo reset is an env gate, not an exception. `POST` in `web/src/app/api/demo/reset/route.ts` returns `new Response("disabled", { status: 404 })` unless `process.env.DEMO_RESET === "1"`. Playwright starts the app with `DEMO_RESET=1` (`playwright.config.ts`).
- No `try/catch` under `web/src`. Do not wrap the file store in a new error type. `changeDb` serializes writes on a module-level promise queue in `web/src/lib/store.ts`; call that instead of writing `web/data/runtime.json` from a component.

## Logging

**Framework:** Not detected. No logger and no `console.*` under `web/src`.

**Patterns:**

- Do not add `console.log` for control flow, pricing, or booking results. The user-visible channel is the French `erreur` string and the `alert` paragraph.
- Playwright uses the `list` reporter (`playwright.config.ts`). Traces are `on-first-retry` only. Do not `console.log` inside specs.

## Comments

**When to Comment:**

- Comment a module when its boundary is the point of a later replacement. The only app comment is the header on `web/src/lib/orders.ts`: screens call this module; Medusa replaces it later. Do not restate that on every function.
- Do not comment obvious JSX, seed rows, or CSS tokens.
- `playwright.config.ts` and `tests/smoke.spec.ts` keep a short English block comment about `PLAYWRIGHT_BASE_URL` and the smoke placeholder. New specs do not need a file banner.
- Skill and agent docs are English. Product strings are French. Do not mix a French comment into a Playwright config comment, or an English sentence into UI copy.

**JSDoc/TSDoc:**

- Not used on app functions. Do not add `@param` blocks to `web/src/lib`.
- The only block comments are the two English notes above plus the ESLint ignore note in `web/eslint.config.mjs`.

## Function Design

**Size:** Keep a function to one decision. Pure helpers stay tiny (`euro`, `keptPriceCents` in `web/src/lib/money.ts`, `when` in `web/src/lib/format.ts`, `sessionEnd` in `web/src/lib/store.ts`). Command functions (`book`, `cancelBooking`, `decide`) are a straight list of guards then one `changeDb`. Page-local UI that is only used once stays in the page file (`PointureLink`).

**Parameters:**

- Pages take the Next 16 promise props and await them:

```tsx
export default async function SessionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ erreur?: string; pointure?: string }>
}) {
  const { id } = await params
  const query = await searchParams
```

- Server actions take a single `FormData`. Read fields with `String(formData.get("…") || "")`. Coerce `choice` and `from` with a ternary that only allows known values (`decideAction` in `web/src/lib/actions.ts`: `"kept"` or `"returned"`, `"accueil"` or `"moi"`).
- `book` takes one object: `{ sessionId, shoeId, firstName, email }`. Other commands take `(id: string)` or `(id, choice)`.
- Store helpers take `db` first: `spotsLeft(db, sessionId, capacity)`, `availableShoes(db, size)`, `memberByEmail(db, email)`.
- Components take a small props object: `Shell({ children })`, `BookingCard({ view, from })` with `from: "moi" | "accueil"`.

**Return Values:**

- Reads return plain data: `SessionRow[]`, `{ session, sizes } | null`, `Shoe[]`, `BookingView[]`.
- Writes return the discriminated union above. Callers must handle `error` before using `booking` or redirecting.
- `euro(cents)` returns a French string (`25 €`, `12,50 €`). `when(iso)` formats with `fr-FR` and `timeZone: "Europe/Paris"`.
- `keptPriceCents` is `buyPriceCents - loanPriceCents`. Use it for the keep price (`BookingView.keptPriceCents`). The session page inlines the same subtraction for the radio label; prefer `keptPriceCents` in new code.
- Normalize email with `trim().toLowerCase()` before member lookup and before storing (`book` in `web/src/lib/orders.ts`, lookup on `web/src/app/moi/page.tsx`).
- Dates in the seed and in `createdAt` are ISO strings from `Date`. Compare instants with `Date.now()` against `sessionEnd`, not with formatted labels.

## Module Design

**Exports:**

- Named exports for everything in `web/src/lib`, `web/src/content`, and `web/src/components`.
- Default export only where the framework requires it: App Router `page.tsx`, `layout.tsx`, `route.ts` handlers, `playwright.config.ts`, `web/eslint.config.mjs`, `web/next.config.ts`.
- Re-export a symbol from the public module when screens must not import the lower layer. `resetDemo` is defined in `web/src/lib/store.ts` and re-exported from `web/src/lib/orders.ts`. The route `web/src/app/api/demo/reset/route.ts` imports it from `@/lib/orders`. Screens import `@/lib/orders`, `@/lib/actions`, `@/lib/money`, `@/lib/format`, and `@/content/habit`. They do not import `@/lib/store` or `@/lib/seed`.
- Forms post with `action={bookAction}` (and cancel/decide). Hidden inputs carry `sessionId`, `bookingId`, `email`, `from`, `choice`. The visible control has a stable `data-testid`.

**Barrel Files:** Not used. There is no `index.ts` under `web/src`. Import the concrete module.

**`data-testid`:**

- Product tests key off ids, not visible copy, except the smoke heading and the Annuler button in `tests/reservation.spec.ts`.
- Static ids: `book-form`, `input-prenom`, `input-email`, `submit-book`, `lookup-email`, `booking-list`, `empty-bookings`.
- Row ids interpolate the domain id: `` `session-${session.id}` ``, `` `shoe-${shoe.id}` ``, `` `booking-${booking.id}` ``, `` `status-${booking.id}` ``, `` `kept-price-${booking.id}` ``, `` `return-${booking.id}` ``, `` `keep-${booking.id}` ``, `` `cancel-${booking.id}` ``.
- Add a test id when a Playwright spec must find the node. Do not add one for decoration.

**Project skills that bind this style:**

- `.agents/skills/playwright-cli/SKILL.md`: specs live in `tests/` and `tests/parity/<slug>/`; the base URL is `PLAYWRIGHT_BASE_URL`, not a hard-coded product host in that skill.
- `.agents/skills/dev/SKILL.md`: the test contract is `docs/TESTING.md`; run `npm test` at the repo root.
- `.cursor/rules/story-gate.mdc`: do not implement a gesture until the story names the gesture and its inverse, the icon (or « sans interface »), a token (or « sans interface »), hover plus empty/error/disabled (or « sans interface »), and a test of both directions.
- `.cursor/rules/parallel-builds.mdc`: a new parity spec is `tests/parity/<slug>/…` and must not replace another lane’s spec file.
- `AGENTS.md`: talk to the owner in French; the demo store is `web/data/runtime.json` through `web/src/lib/orders.ts`; member price is an email already present in `members` (`lea@ligne.club` in `web/src/lib/seed.ts`).

---

*Convention analysis: 2026-12-02*
