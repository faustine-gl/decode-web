---
last_mapped_commit: 68a339646c08e8ee827b32db22ea0f65823151ec
last_mapped_at: 2026-12-02
---
<!-- refreshed: 2026-12-02 -->
# Architecture

**Analysis Date:** 2026-12-02

## System Overview

The repository is a Decode Project Kit checkout with three planes that do not share a runtime. The plane that answers HTTP on port 3000 is a Next.js App Router process in `web/`. The plane that the 1 December 2026 brief treats as the product contract is `docs/architecture.md` and has no application code. The plane used as the visual reference is static HTML under `_bmad-output/planning/maquettes/`.

```text
┌─────────────────────────────────────────────────────────────┐
│  Browser                                                    │
├──────────────────┬──────────────────┬───────────────────────┤
│  Club pages      │  Server actions  │  Demo reset           │
│  `web/src/app/`  │  `lib/actions.ts`│  `api/demo/reset`     │
└────────┬─────────┴────────┬─────────┴──────────┬────────────┘
         │                  │                     │
         ▼                  ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│  Orders facade (only write/read API the UI may call)        │
│  `web/src/lib/orders.ts`                                    │
└─────────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│  In-process file store + seed                               │
│  `web/src/lib/store.ts`  →  `web/data/runtime.json`         │
│  seed: `web/src/lib/seed.ts`   types: `web/src/lib/types.ts`│
└─────────────────────────────────────────────────────────────┘

Not on this path (separate planes):

  docs/architecture.md          December contract, no runtime
  _bmad-output/planning/maquettes/   static HTML, port 8765
  projets/index.html            static vitrine, not a Next route
  _bmad/ + docs/ + .cursor/rules/    agent process, not the app
```

`docs/decisions.md` (2026-12-01) records that `web/` is not carried forward (« on abandonne `web/` ») and that the 27 November cadrage is not the product perimeter. `docs/architecture.md` is the document that story L0-3 says is authoritative, and it states that it contains no code. The modules it names (Supabase, Medusa, Sanity, Resend, n8n, Docker) are not imported anywhere under `web/src`.

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Root layout | French document, display and sans font variables, metadata from the habit | `web/src/app/layout.tsx` |
| Shell | Header and the three nav links | `web/src/components/shell.tsx` |
| Timetable | Upcoming sessions, places, link into a session | `web/src/app/page.tsx` |
| Session form | Size filter, shoe choice, book form | `web/src/app/seances/[id]/page.tsx` |
| My sessions | E-mail lookup and that person's bookings | `web/src/app/moi/page.tsx` |
| Desk | Every non-cancelled booking; return or keep after the session | `web/src/app/accueil/page.tsx` |
| Booking card | Status, cancel, return, keep | `web/src/components/booking-card.tsx` |
| Server actions | FormData in, `redirect` out, cache revalidation | `web/src/lib/actions.ts` |
| Orders | Validation, pricing snapshot, spots, shoe availability, views | `web/src/lib/orders.ts` |
| Store | Read/write JSON, serialize mutations, spot and shoe predicates | `web/src/lib/store.ts` |
| Seed | Demo members, sessions, shoes, two bookings | `web/src/lib/seed.ts` |
| Domain types | `Practice`, `Session`, `Shoe`, `Booking`, `Member`, `Db` | `web/src/lib/types.ts` |
| Habit copy | Club name, practices, sentence, member hint, practice labels | `web/src/content/habit.ts` |
| Money | Centimes to `€` text; keep-price = buy − loan | `web/src/lib/money.ts` |
| Dates | `fr-FR` format in `Europe/Paris` | `web/src/lib/format.ts` |
| Demo reset | POST that rewrites the file when `DEMO_RESET=1` | `web/src/app/api/demo/reset/route.ts` |
| Styles | Tokens and every class the React UI uses | `web/src/app/globals.css` |
| December contract | Seven services, tables, workflows, screens — prose only | `docs/architecture.md` |
| Maquettes | Clickable film (club, demo, coulisses, agence) | `_bmad-output/planning/maquettes/` |

## Pattern Overview

**Overall:** Server-rendered Next.js App Router with a single command facade over a JSON file. No client components.

**Key Characteristics:**
- UI modules are async Server Components. A repo search of `web/src` finds no `"use client"`.
- Pages and `web/src/components/booking-card.tsx` call `web/src/lib/orders.ts` and `web/src/lib/actions.ts`. Only `orders.ts` imports `web/src/lib/store.ts`.
- Mutations are React server actions. They return by `redirect`, including business errors in the `erreur` query string. They do not return JSX state.
- A booking freezes prices at insert time (`sessionPriceCents`, `loanPriceCents`, `buyPriceCents` on `Booking` in `web/src/lib/types.ts`). Later seed edits do not change an existing row.
- Identity is the e-mail string. There is no session, cookie, or password. A known address in `db.members` receives the member price inside `book()` (`web/src/lib/orders.ts`).
- `next.config.ts` sets `cacheComponents: true` and `partialPrefetching: true`. Dynamic routes export `instant = false` (`web/src/app/page.tsx`, `accueil/page.tsx`, `moi/page.tsx`, `seances/[id]/page.tsx`). `readDb` and `changeDb` call `connection()` from `next/server` before touching the file (`web/src/lib/store.ts`).
- Copy for the club name and the member hint lives in `web/src/content/habit.ts`. Screen-specific sentences are inline in the page files.

## Layers

**Pages (App Router):**
- Purpose: Read a view model and render HTML. Own the route, the empty state, and the error query display.
- Location: `web/src/app/`
- Contains: `page.tsx` files, `layout.tsx`, `globals.css`, `api/demo/reset/route.ts`
- Depends on: `@/components/*`, `@/lib/orders`, `@/lib/actions`, `@/lib/format`, `@/lib/money`, `@/content/habit`
- Used by: The Next.js server started with `npm run dev --prefix web`

**Components:**
- Purpose: Shared chrome and the booking card. No data access of their own except the actions they submit.
- Location: `web/src/components/`
- Contains: `shell.tsx`, `booking-card.tsx`
- Depends on: `habit`, `actions`, `format`, `money`, the `BookingView` type from `orders.ts`
- Used by: Every page under `web/src/app/`

**Orders facade:**
- Purpose: The only domain API. Screens do not know the file path, the seed, or the queue.
- Location: `web/src/lib/orders.ts`
- Contains: `listSessions`, `getSession`, `shoesForSize`, `book`, `bookingsForEmail`, `deskList`, `cancelBooking`, `decide`, `resetDemo` re-export
- Depends on: `store.ts`, `money.ts`, `types.ts`
- Used by: Pages, `actions.ts`, the reset route

**Store:**
- Purpose: Load or create `runtime.json`, apply one mutation at a time, answer spot and shoe questions.
- Location: `web/src/lib/store.ts`
- Contains: `readDb`, `changeDb`, `resetDemo`, `spotsLeft`, `availableShoes`, `memberByEmail`, `sessionEnd`, `isHeld`
- Depends on: `node:fs`, `seed.ts`, `types.ts`, `next/server` `connection`
- Used by: `orders.ts` only

**Content and formatting leaves:**
- Purpose: Strings, euro text, Paris dates. No I/O.
- Location: `web/src/content/habit.ts`, `web/src/lib/money.ts`, `web/src/lib/format.ts`
- Contains: Pure data and pure functions
- Depends on: Nothing in `web/src`
- Used by: Pages and `orders.ts` (`keptPriceCents`)

**Written contract (not a layer of `web/`):**
- Purpose: Fix the December product: one Next.js app as the visitor's only write door, Supabase tables, Medusa catalog, Sanity copy, Resend mail, n8n workflows.
- Location: `docs/architecture.md`
- Contains: Mermaid flux, table shapes, four workflows, screen read/write matrix, env var names
- Depends on: Nothing in the TypeScript graph
- Used by: Stories under `docs/stories/` (L0-3 points here). Do not treat it as a map of `web/src`.

**Prototype plane:**
- Purpose: The film to review. `_bmad-output/planning/maquettes/DESIGN.md` states that `web/` on port 3000 is not the screen under review.
- Location: `_bmad-output/planning/maquettes/` (`index.html`, `demo/index.html`, `coulisses/index.html`, `agence/index.html`, `figma-frames.html`)
- Contains: Self-contained HTML and CSS. No import into `web/`.
- Depends on: A static file server in that folder (documented as `http://127.0.0.1:8765/`). No script in either `package.json` starts it.
- Used by: Design review, not by Playwright (`playwright.config.ts` points at port 3000 and `web`).

## Data Flow

### Primary Request Path

Booking a session:

1. `GET /seances/[id]` loads the session and the shoes for the selected size (`web/src/app/seances/[id]/page.tsx`, `getSession` then `shoesForSize`).
2. The form's `action` is `bookAction` (`web/src/lib/actions.ts`).
3. `book()` trims the name, lowercases the e-mail, and returns `{ error }` for a missing name, a bad e-mail, a missing or ended session, a full session, or a shoe that `availableShoes` no longer lists (`web/src/lib/orders.ts`).
4. On success, `changeDb` runs the insert inside the store queue. The new `Booking` copies member-or-trial session price and both shoe prices, status `reserved` (`web/src/lib/orders.ts`).
5. `bookAction` calls `revalidatePath("/", "layout")` and `redirect` to `/moi?email=…` (`web/src/lib/actions.ts`).
6. `MinePage` reads `bookingsForEmail` and renders one `BookingCard` per row (`web/src/app/moi/page.tsx`).

### Cancel before the session starts

1. `BookingCard` posts `cancelAction` with `bookingId` and `email` when `canCancel` is true (`web/src/components/booking-card.tsx`).
2. `canCancel` is `!ended && status === "reserved"` (`web/src/lib/orders.ts`, `toView`).
3. `cancelBooking` sets `status` to `cancelled`. It refuses if the session end is already in the past or the status is not `reserved`.
4. Lists drop `cancelled` rows (`bookingsForEmail`, `deskList`). `spotsLeft` counts only `reserved`, so the seat returns.

### Return or keep after the session ends

1. `canDecide` is `ended && status === "reserved"` (`web/src/lib/orders.ts`).
2. `decideAction` maps the hidden `choice` to `"kept"` or `"returned"` (`web/src/lib/actions.ts`).
3. `decide()` refuses when the session has not ended or the status is not `reserved`, then writes the choice.
4. `from=accueil` redirects to `/accueil`; otherwise to `/moi?email=…`.
5. A `kept` shoe leaves the available set via `isKept` in `web/src/lib/store.ts`. A `returned` shoe does not. Neither status occupies a spot.

### Desk and lookup

1. `GET /accueil` calls `deskList()` and shows every non-cancelled booking (`web/src/app/accueil/page.tsx`).
2. `GET /moi?email=` calls `bookingsForEmail`. An empty address renders the form and no empty-state alert (`web/src/app/moi/page.tsx`).

### Demo reset

1. Playwright `beforeEach` POSTs `/api/demo/reset` (`tests/reservation.spec.ts`).
2. `playwright.config.ts` starts `npm run dev --prefix web` with `DEMO_RESET=1`.
3. The route returns 404 `"disabled"` when that variable is not `"1"`, otherwise `resetDemo()` (`web/src/app/api/demo/reset/route.ts`).
4. `resetDemo` replaces the file with `createSeed()` and does not go through the mutation queue (`web/src/lib/store.ts`).

**State Management:**
- There is no client store and no React context. The file is the state.
- Path: `process.env.STORE_PATH` or `path.join(process.cwd(), "data", "runtime.json")` (`web/src/lib/store.ts`). With `npm run dev --prefix web`, cwd is `web/`, so the file is `web/data/runtime.json`. That directory is gitignored (`.gitignore`).
- First read creates the file from `createSeed()` when it is missing.
- After a successful action, `refresh()` in `web/src/lib/actions.ts` revalidates the layout path.
- The e-mail in the query string is how "my sessions" finds rows. It is not an authenticated subject.

### Domain rules encoded in the store

- One spot per booking with status `reserved` (`spotsLeft` in `web/src/lib/store.ts`). `cancelled`, `returned`, and `kept` free the seat.
- A shoe is unavailable when any booking holds it as `reserved` or `kept`.
- Session end is `startsAt + durationMin` (`sessionEnd`). The code uses `Date.now()` against that instant. Display uses `Europe/Paris` (`web/src/lib/format.ts`). Seed times use the server's local `setHours` (`web/src/lib/seed.ts`).
- Member match is case-insensitive e-mail equality against `db.members`. The seeded member is `lea@ligne.club` (`web/src/lib/seed.ts`). On a match, the stored first name is the member's, and `sessionPriceCents` is `memberPriceCents`.
- Keep price shown on the card is `buyPriceCents - loanPriceCents` (`keptPriceCents` in `web/src/lib/money.ts`).

## Key Abstractions

**Habit:**
- Purpose: The words of one club, kept out of the command functions.
- Examples: `web/src/content/habit.ts` (`habit`, `practiceLabel`)
- Pattern: A frozen object. `layout.tsx` and the pages import it. `orders.ts` does not.

**Db:**
- Purpose: The whole persisted document: `sessions`, `shoes`, `bookings`, `members`.
- Examples: `web/src/lib/types.ts`, written as JSON by `web/src/lib/store.ts`
- Pattern: One JSON object, no migrations, no schema library. `JSON.parse` is trusted.

**Orders result:**
- Purpose: Business failure without throwing.
- Examples: `book`, `cancelBooking`, `decide` in `web/src/lib/orders.ts`
- Pattern: `{ error: string } | { booking: Booking }` or `{ error: string } | { ok: true }`. Actions branch on `"error" in result`.

**BookingView:**
- Purpose: The card's read model: booking, session row (spots and `ended`), shoe, keep price, `canDecide`, `canCancel`.
- Examples: `toView` in `web/src/lib/orders.ts`, consumed by `web/src/components/booking-card.tsx`
- Pattern: Built at read time from the three arrays. A dangling `sessionId` or `shoeId` drops the row (`null` filtered out).

**December screen contract:**
- Purpose: For the product in `docs/architecture.md`, each screen has a read source, a write, an empty state, and two pause states (Supabase, n8n).
- Examples: The screen table in `docs/architecture.md`
- Pattern: Not implemented in `web/src`. New product code follows that table instead of the loan-shoe flow.

## Entry Points

**Next.js dev / start:**
- Location: `web/package.json` scripts `dev`, `build`, `start`; config `web/next.config.ts`
- Triggers: `npm run dev --prefix web`, Playwright `webServer`, root `npm test`
- Responsibilities: Serve `web/src/app`. Turbopack root is the `web/` directory.

**Home:**
- Location: `web/src/app/page.tsx`
- Triggers: `GET /`
- Responsibilities: List sessions with `ended === false`.

**Session:**
- Location: `web/src/app/seances/[id]/page.tsx`
- Triggers: `GET /seances/:id` and `?pointure=`
- Responsibilities: 404 via `notFound()` when the id is absent. Hide the form when the session ended or has no spots.

**My sessions:**
- Location: `web/src/app/moi/page.tsx`
- Triggers: `GET /moi`
- Responsibilities: Lookup form (`method="get"`) and the booking list.

**Desk:**
- Location: `web/src/app/accueil/page.tsx`
- Triggers: `GET /accueil`
- Responsibilities: Staff-facing list. Same card component, `from="accueil"`.

**Reset:**
- Location: `web/src/app/api/demo/reset/route.ts`
- Triggers: `POST /api/demo/reset`
- Responsibilities: Test hook. Disabled unless `DEMO_RESET=1`.

**Playwright:**
- Location: `playwright.config.ts`, `tests/`
- Triggers: `npm test` at the repo root
- Responsibilities: Boot the Next app and drive the gestures. `workers: 1`, `fullyParallel: false`.

**Maquettes:**
- Location: `_bmad-output/planning/maquettes/index.html`
- Triggers: A static server in that directory, not the Next process
- Responsibilities: Prototype only.

**Vitrine stub:**
- Location: `projets/index.html`
- Triggers: Not mounted by `web/`. `README.md` points at this file for the empty `/projets` page.
- Responsibilities: Static page stating that no real case is published.

## Architectural Constraints

- **Threading:** Node's single-threaded event loop. Mutations in one process share the module-level `queue` promise in `web/src/lib/store.ts`. That queue does not coordinate two Node processes or two serverless isolates. The JSON file is the wrong store for the December Vercel deployment described in `docs/architecture.md`.
- **Global state:** `let queue` in `web/src/lib/store.ts`. `habit` in `web/src/content/habit.ts` is immutable. No other module singletons.
- **Circular imports:** Not present. Direction is `app` and `components` → `actions.ts` → `orders.ts` → `store.ts` → `seed.ts` and `types.ts`. `money.ts`, `format.ts`, and `habit.ts` are leaves. `store.ts` does not import `orders.ts`.
- **UI must not open the file:** A page, a component, or an action imports `orders.ts`. Adding `fs` or a `store.ts` import in `web/src/app` or `web/src/components` breaks the facade the November engine and `web/src/lib/orders.ts` both document.
- **Abandoned app versus current contract:** `docs/decisions.md` (2026-12-01) abandons `web/` and freezes the brief. `docs/architecture.md` replaces `_bmad-output/planning/architecture.md` (its own header says the 27 November draft no longer applies). The November spine `_bmad-output/planning/architecture/architecture-Site_Vitrine-2026-11-27/ARCHITECTURE-SPINE.md` and `_bmad-output/planning/architecture.md` describe the loan-shoe engine that `web/src` actually runs. Do not extend that engine to satisfy a December story, and do not cite the spine as the live contract.
- **December write path, when that contract is built:** `docs/architecture.md` says the browser talks to Next.js, visitor writes go through Next.js with the server key, and the only direct browser read is the open journal subscribed to Supabase `reservations` and `seances`. Do not call Medusa, Sanity, Resend, or n8n from a client component.
- **Auth of the running app:** No password (`AGENTS.md`, and the lookup form in `web/src/app/moi/page.tsx`). The December contract's `comptes` plus Supabase Auth is specified in `docs/architecture.md` and is not in `web/src`.
- **Story and UI gates (agent skills and rules):** `.cursor/rules/story-gate.mdc` blocks a feature until gesture and inverse, icon, token color, hover and states, and a test are filled. `.cursor/rules/cadrage.mdc` allows code only for the assigned story in `docs/stories/`, with a dated `BRIEF VALIDÉ` in `docs/decisions.md` (present, 2026-12-01). New UI uses the tokens of the surface being edited: `web/src/app/globals.css` for the React app (`--paper`, `--paper-2`, `--ink`, `--muted`, `--line`, `--signal`), or the maquette `:root` in `_bmad-output/planning/maquettes/index.html` for the prototype. Skills `.agents/skills/unslop` and `.agents/skills/avoid-ai-design` apply to new UI; inside an existing system the change stays surgical. `.cursor/rules/parallel-builds.mdc` and `docs/jcode-fanout.md` require one ownership path per parallel lane. `web/src/app/globals.css` and `web/src/components/**` are the shared hot spots to keep sequential.
- **Cache:** New server reads of `runtime.json` go through `readDb` or `changeDb` so `connection()` runs. A bare `fs` read in a page is cached under `cacheComponents: true`.
- **Language:** UI strings and domain errors are French. Routes are French nouns (`/seances`, `/moi`, `/accueil`).
- **BMAD spines:** A new architecture spine is produced by `.agents/skills/bmad-architecture` into `_bmad-output/planning/architecture/`. That skill does not describe the `web/` runtime. Do not paste a spine into `web/src`.

## Anti-Patterns

### Teaching `web/` the December services

**What happens:** A Supabase client, a Medusa call, or a Sanity fetch is added inside `web/src/app/seances/[id]/page.tsx` or next to `book()` while the page still creates a loan-shoe `Booking`.
**Why it's wrong:** `docs/decisions.md` drops both the shoe-loan gesture and the existing `web/` tree. `docs/architecture.md` is a different domain (sessions and reservations in Supabase, catalog in Medusa, copy in Sanity). Mixing them leaves two pricing models and two identities in one route.
**Do this instead:** Leave `web/src/lib/orders.ts` as the loan-shoe demo. Implement the December contract in a new Next route tree whose server modules match the write door in `docs/architecture.md`, with screens calling that door the way pages call `orders.ts` today.

### Opening the JSON file from a page

**What happens:** A server component imports `readDb` or `fs` and pushes into `db.bookings`.
**Why it's wrong:** It skips validation, the price snapshot, and the queue in `web/src/lib/store.ts`. Two requests can overwrite the file.
**Do this instead:** Add a function on `web/src/lib/orders.ts` that calls `changeDb`, and a server action in `web/src/lib/actions.ts` that redirects with `erreur` on `{ error }`.

### Writing the file outside the queue

**What happens:** `resetDemo` in `web/src/lib/store.ts` calls `write(seed)` on its own, while `mutate` does read-then-write on `queue`.
**Why it's wrong:** A booking that read the file before the reset can write the old document back afterward. Playwright hides this because `workers` is 1 and each test resets before navigating.
**Do this instead:** Any new writer uses `changeDb`. A reset belongs inside that same queue (the `mutate` helper in `web/src/lib/store.ts`) so it cannot land between another mutation's read and write.

### Client state for a booking

**What happens:** A `"use client"` form keeps the chosen shoe and calls `fetch` to a new route handler that writes JSON.
**Why it's wrong:** The app has no client boundary. Errors already travel as redirects (`web/src/lib/actions.ts`). A second client cache will disagree with `runtime.json` after `revalidatePath`.
**Do this instead:** A server action, a hidden input, and a `data-testid` on the control the Playwright spec clicks.

## Error Handling

**Strategy:** Domain failures are `{ error: string }` values. The action copies the string into `erreur` and redirects back to the screen that submitted. Unexpected failures (`JSON.parse`, missing file permissions) propagate as Next.js errors. There is no logger.

**Patterns:**
- Validation messages are French literals in `web/src/lib/orders.ts` (`"Le prénom manque."`, `"Cette séance est complète."`, `"Cette paire n’est plus disponible."`, and the cancel/decide strings).
- Pages render `searchParams.erreur` in `<p className="alert" role="alert">` (`web/src/app/seances/[id]/page.tsx`, `moi/page.tsx`, `accueil/page.tsx`).
- Unknown session id: `notFound()` in `web/src/app/seances/[id]/page.tsx`. There is no `not-found.tsx`.
- Empty lists are sentences in the page, not thrown errors: `"Aucune séance à venir."`, `"Aucune séance pour cet e-mail."`, `"Aucune réservation."`, `"Plus de paire en {size}."`.
- The book button is `disabled` when `shoes.length === 0` (`web/src/app/seances/[id]/page.tsx`). Full or ended sessions omit the form.
- Reset without the flag: HTTP 404 body `disabled` (`web/src/app/api/demo/reset/route.ts`).
- Do not `throw` for a rule the user can correct. Reserve throws for programmer mistakes and corrupt storage.

## Cross-Cutting Concerns

**Logging:** No logging library and no `console` use under `web/src`. Do not add request logs in the orders facade for the demo path. The December contract records n8n execution history in n8n, not in Supabase (`docs/architecture.md`).

**Validation:** Inline in `book`, `cancelBooking`, and `decide`. No Zod or schema file. Prices are integers of centimes (`trialPriceCents`, `memberPriceCents`, `loanPriceCents`, `buyPriceCents`). `euro()` in `web/src/lib/money.ts` divides by 100 and uses a comma for non-integers.

**Authentication:** Running app: membership is `memberByEmail` against the `members` array. Anyone who can open `/accueil` can return or keep any booking; the desk does not check a role. December contract: Supabase Auth plus a `comptes` row, public signup creates `essai`, and the anonymous key cannot read `prospects`, `creneaux`, `limites`, or `comptes` (`docs/architecture.md`). That split is not coded.

**Tests as the gesture lock:** `tests/reservation.spec.ts` covers book-then-cancel, member keep with the deducted price, and return from `/accueil`. `tests/smoke.spec.ts` checks `GET /` renders "Ligne". Parity specs live in `tests/parity/l0-5/` and `tests/parity/l0-6/`. New gestures get a spec next to these, including the inverse action.

**CI:** `.github/workflows/ci.yml` runs smoke on push and pull request, and the full Playwright suite on a weekly schedule or `workflow_dispatch`. Root `npm ci` and `npm ci --prefix web` are both required.

---

*Architecture analysis: 2026-12-02*
