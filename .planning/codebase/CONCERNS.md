---
last_mapped_commit: 68a339646c08e8ee827b32db22ea0f65823151ec
last_mapped_at: 2026-12-02
---
# Codebase Concerns

**Analysis Date:** 2026-12-02

`docs/decisions.md` (2026-12-01) abandons `web/`. The gaps below describe that leftover code. They are not a backlog. The Nov 27 spine (`_bmad-output/planning/architecture/architecture-Site_Vitrine-2026-11-27/ARCHITECTURE-SPINE.md`) no longer applies. The current source of the product is `_bmad-output/planning/maquettes/`. Do not schedule work in `web/` from this list.

## Tech Debt

**One JSON document does both the slot and the sale:**
- Issue: `web/src/lib/orders.ts` is a single door. `book`, `cancelBooking`, and `decide` read and write one `Db` (`sessions`, `shoes`, `bookings`, `members`) in `web/src/lib/types.ts`. A booking row copies the session price and both shoe prices and stores the decision on the same object. The file header still says Medusa will replace the whole module. AD-4 and AD-6 in `ARCHITECTURE-SPINE.md` replace that reading: two disjoint ports, `reservationId` only on the sale, the slot stores `compteId` and never the shoe, Medusa never stores the session.
- Files: `web/src/lib/orders.ts`, `web/src/lib/types.ts`, `web/src/lib/store.ts`, `web/src/lib/seed.ts`, `_bmad-output/planning/architecture/architecture-Site_Vitrine-2026-11-27/ARCHITECTURE-SPINE.md`
- Impact: swapping in Supabase and Medusa means a rewrite of every caller, not a drop-in behind the same functions. Pages import `orders` directly (`web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`, `web/src/lib/actions.ts`).
- Fix approach: keep the page-facing names (`listSessions`, `book`, `cancelBooking`, `decide`). Split the body into a slot writer and a sale writer that share only an opaque id. Stop claiming, in the `orders.ts` comment, that Medusa owns sessions. Do this when lot 5 is allowed to touch `web/`, not before.

**Session rows carry prices:**
- Issue: `Session` has `trialPriceCents` and `memberPriceCents`. AD-3 says the slot has no price and the habit has no price. The sale copies both amounts at reserve time. Today `book` in `web/src/lib/orders.ts` copies `session.memberPriceCents` or `session.trialPriceCents` onto the booking, and the home row prints `session.trialPriceCents` (`web/src/app/page.tsx`).
- Files: `web/src/lib/types.ts`, `web/src/lib/orders.ts`, `web/src/lib/seed.ts`, `web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`
- Impact: a theme with the sale module off still has prices on the slot. A later Medusa price cannot move without editing the session type.
- Fix approach: when the ports split, copy prices only inside the sale port. Leave the public euro rendering in `web/src/lib/money.ts`.

**The habit is Ligne, compiled into the pages:**
- Issue: AD-1 asks for a closed schema (`nom`, `textes`, `photos`, `nomCreneau`, `nomObjet`, `modules`) that the engine reads without testing the theme name. `web/src/content/habit.ts` is a flat object (`id`, `name`, `practices`, `sentence`, `memberHint`) imported by `web/src/app/layout.tsx`, `web/src/components/shell.tsx`, `web/src/app/page.tsx`, and `web/src/app/moi/page.tsx`. There is no second theme, no photo map, and no module switch.
- Files: `web/src/content/habit.ts`, `web/src/components/shell.tsx`, `web/src/app/layout.tsx`
- Impact: turning the sale off, or loading copy from Sanity, requires edits in every page that imports `habit`.
- Fix approach: grow `habit.ts` to the closed schema before any Sanity client. Pages read labels from that object. Do not add `if (habit.id === "ligne")` branches.

**Seed numbers and models drift from the cadrage:**
- Issue: `_bmad-output/party-mode/cadrage-demo.md` fixes every session at 25 € trial / 15 € member, every loan at 12 €, a worn Route 42 at 128 € (keep 116 €), a new Force 42 at 180 € (keep 168 €), and says Train and Hyrox are not in this demo. `createSeed` in `web/src/lib/seed.ts` uses 20 € / 12 € on `session-course`, 30 € / 20 € on `session-hyrox`, a Train loan at 10 €, a Hyrox loan at 15 €, and no worn-pair price. `tests/reservation.spec.ts` locks the code figure: Léa’s keep price is `148 €` (160 € − 12 €).
- Files: `web/src/lib/seed.ts`, `tests/reservation.spec.ts`, `_bmad-output/party-mode/cadrage-demo.md`
- Impact: the app and the maquette (`tests/parity/l0-5/demo-gestes.spec.ts`, `tests/parity/l0-6/coulisses-gestes.spec.ts`) are two products. A planner that “aligns the seed” will break the green reservation spec, and the reverse leaves the film wrong.
- Fix approach: change seed and `tests/reservation.spec.ts` in the same edit, only when the maquette prices are the accepted source. Until then, treat `seed.ts` as the executable fixture.

**`instant = false` is a blanket Cache Components opt-out:**
- Issue: `web/next.config.ts` sets `cacheComponents: true` and `partialPrefetching: true`. Every page exports `instant = false` (`web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`). In Next.js 16 that flag opts the segment out of instant-navigation validation. It does not make the route dynamic, and it does not allow `Date.now()` or `new Date()` in a prerender. Dynamic reads work only because `readDb` and `changeDb` in `web/src/lib/store.ts` await `connection()` from `next/server` before touching the clock (`sessionEnd`, booking ids, `withMeta` in `web/src/lib/orders.ts`).
- Files: `web/next.config.ts`, `web/src/lib/store.ts`, `web/src/lib/orders.ts`, `web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`
- Impact: a new page that reads the store without `connection()`, or that calls `Date.now()` above that await, fails the production build or serves a prerendered shell. `notFound()` in `web/src/app/seances/[id]/page.tsx` runs after `connection()`, so Cache Components can still send status 200 and then the not-found UI.
- Fix approach: any new server read of `web/data/runtime.json` goes through `readDb` or `changeDb`. Do not call `read` / `write` from a page. Remove `instant = false` only when that route has a Suspense boundary around the runtime data and no synchronous clock in the shell.

**In-process queue is the only write lock:**
- Issue: `mutate` in `web/src/lib/store.ts` chains a module-level `queue` promise, then `read` + change + `writeFileSync`. `resetDemo` calls `write` directly and does not join the queue. `readDb` does not wait for the queue either. Writes are not atomic (no temp file and rename) and there is no cross-process lock. `JSON.parse` has no recovery if the file is torn or empty.
- Files: `web/src/lib/store.ts`, `web/src/app/api/demo/reset/route.ts`
- Impact: two Node processes (a second `next dev`, a serverless isolate per request, or a reset overlapping a booking) lose updates. A reset that lands while a `mutate` callback already holds the old object is overwritten when that callback writes. A half-written `web/data/runtime.json` throws on the next request and the page has no `error.tsx`.
- Fix approach: route `resetDemo` through the same queue. Write to a sibling temp file and `rename` over the target. On parse failure, surface an error instead of throwing out of the page. Replace the file with Supabase before any host that runs more than one process. Do not add a second store beside this file.

**Mutations always rewrite the file:**
- Issue: `mutate` calls `write(db)` after every change, including when `book`, `cancelBooking`, or `decide` return `{ error }` without editing the object. The closure receives the live object, so a future edit that mutates and then returns an error still persists.
- Files: `web/src/lib/store.ts`, `web/src/lib/orders.ts`
- Impact: wasted writes today. A mistaken early mutation becomes durable with no transaction rollback.
- Fix approach: validate on a copy, or write only when the change reports a success flag. Keep the read-modify-write inside `changeDb`.

**Booking ids are `booking-${Date.now()}`:**
- Issue: `book` in `web/src/lib/orders.ts` uses the clock. The queue serializes changes in one process but two bookings in the same millisecond share an id. `cancelBooking` and `decide` use `Array.find`, so they hit the first row. React keys and `data-testid` values collide (`web/src/components/booking-card.tsx`).
- Files: `web/src/lib/orders.ts`, `web/src/components/booking-card.tsx`
- Impact: the second reservation cannot be cancelled or decided on its own. Tests hide this because each case resets and creates at most one new row (`tests/reservation.spec.ts`).
- Fix approach: use `crypto.randomUUID()` inside `changeDb`, after `connection()`.

**Desk can cancel, and the card does not know the surface:**
- Issue: the cadrage says the front desk records return or keep and does not cancel for the person. `BookingCard` renders Annuler whenever `canCancel` is true, for both `from="moi"` and `from="accueil"`. `canCancel` is `!ended && status === "reserved"` (`web/src/lib/orders.ts`). Noah’s Hyrox row (`booking-hyrox-plein` in `web/src/lib/seed.ts`) therefore shows Annuler on `/accueil`.
- Files: `web/src/components/booking-card.tsx`, `web/src/app/accueil/page.tsx`, `web/src/lib/orders.ts`, `web/src/lib/seed.ts`
- Impact: a public desk page can cancel a future reservation. The gesture the film describes is absent as a restriction.
- Fix approach: pass `from` into the cancel branch and render Annuler only for `moi`. Keep return and keep on both surfaces. Cover both in Playwright.

**Agent instructions still point at Neon and an empty kit title:**
- Issue: `AGENTS.md` still titles the repo `{{PROJECT_NAME}}` and says Medusa + Neon will replace `web/data/runtime.json`. The spine and `_bmad-output/party-mode/cadrage-demo.md` say Supabase is the single database and Neon is the rejected alternative. `MANIFEST.md` still describes `AGENTS.md` as a template to fill.
- Files: `AGENTS.md`, `MANIFEST.md`, `_bmad-output/planning/architecture/architecture-Site_Vitrine-2026-11-27/ARCHITECTURE-SPINE.md`
- Impact: the next agent can add a second database or leave the placeholder in place.
- Fix approach: when editing agent docs, name Supabase as the single store, say the file in `web/src/lib/store.ts` is the stand-in, and replace the title placeholder. Do not introduce Neon.

**Parallel-build contract is unfilled:**
- Issue: `HOTSPOTS=` in `.cursor/rules/parallel-builds.mdc` is empty. The ownership table in `docs/jcode-fanout.md` has only a commented example. The files that must stay sequential are the shared shell, the stylesheet, the order door, and the store.
- Files: `.cursor/rules/parallel-builds.mdc`, `docs/jcode-fanout.md`, `web/src/app/globals.css`, `web/src/components/shell.tsx`, `web/src/lib/orders.ts`, `web/src/lib/store.ts`, `web/src/content/habit.ts`
- Impact: two lanes will edit the same module. `git stash` is forbidden as a fix by the rule itself.
- Fix approach: write the ownership row before any second lane. Put the paths above in `HOTSPOTS=`.

**Node types are split and Node itself is unpinned in the app:**
- Issue: the spine records `@types/node` 20 in `web/package.json` and 22 at the repo root `package.json`. CI (`.github/workflows/ci.yml`) uses Node 22. There is no `engines` field and no `.nvmrc`.
- Files: `web/package.json`, `package.json`, `.github/workflows/ci.yml`
- Impact: local typecheck and CI can disagree on Node APIs (`fs`, `crypto`).
- Fix approach: pin one Node version in both packages and in CI. Keep a single `@types/node` major.

## Known Bugs

**Cancel and decide trust the posted booking id, not the person:**
- Symptoms: any client that can call the server actions can cancel or decide a reservation by id. The email field is not compared to `booking.email`.
- Files: `web/src/lib/actions.ts`, `web/src/lib/orders.ts`, `web/src/components/booking-card.tsx`, `web/src/app/accueil/page.tsx`
- Trigger: open `/accueil` (no login). Booking ids are in the HTML (`data-testid={`booking-${booking.id}`}` and hidden `bookingId` inputs). Submit `cancelAction` or `decideAction` with that id. `decideAction` also coerces any `choice` other than `"kept"` into `"returned"`.
- Workaround: the demo is single-machine and the desk is intentionally open (`AGENTS.md`). That is not a check. Add an ownership check inside `cancelBooking` and `decide` before this host is reachable by anyone else.

**Same-millisecond booking ids collide:**
- Symptoms: two rows share `booking-<ms>`. The first `find` wins. The list shows two cards with one test id.
- Files: `web/src/lib/orders.ts`
- Trigger: two successful `book` calls in the same millisecond in one process.
- Workaround: none in the data. Ids must be unique before more than one booking is created in a tight loop.

**A corrupt store file takes down every page:**
- Symptoms: `JSON.parse` throws. There is no `web/src/app/error.tsx` and no `web/src/app/not-found.tsx`. The request fails with the framework error screen.
- Files: `web/src/lib/store.ts`, `web/src/app/layout.tsx`
- Trigger: interrupt a write, or hand-edit `web/data/runtime.json` into invalid JSON. The directory is gitignored (`.gitignore` lists `web/data/`).
- Workaround: delete `web/data/runtime.json`. The next `read` recreates it from `createSeed`.

**Reset can be overwritten by an in-flight mutation:**
- Symptoms: after `POST /api/demo/reset`, a booking from before the reset reappears.
- Files: `web/src/lib/store.ts`, `web/src/app/api/demo/reset/route.ts`
- Trigger: `resetDemo` writes the seed while `mutate` has already read the old document and has not written yet.
- Workaround: tests avoid this by running Playwright with `workers: 1` (`playwright.config.ts`) and awaiting each click before the next reset. Keep that until reset joins the queue.

**Unknown session responds as a streamed not-found after a 200 shell:**
- Symptoms: with Cache Components, a missing `/seances/:id` can start as status 200 and then render the not-found UI. The page calls `notFound()` only after `getSession` (`web/src/app/seances/[id]/page.tsx`).
- Files: `web/src/app/seances/[id]/page.tsx`, `web/next.config.ts`
- Trigger: request a session id that is not in the file while `cacheComponents` is on.
- Workaround: none in the app. A proxy is required for a real request-time 404. Low impact while the site stays on one machine.

## Security Considerations

**Identity is the email string in the query:**
- Risk: anyone who knows `lea@ligne.club` sees Léa’s reservations, member price, and actions. The address is printed as a hint in `web/src/content/habit.ts` and lands in `/moi?email=`. The desk lists every active booking, including first name, prices, and status, with no staff check.
- Files: `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`, `web/src/content/habit.ts`, `web/src/lib/orders.ts`, `web/src/lib/actions.ts`
- Current mitigation: the product decision for the running demo is no password (`AGENTS.md`). The cadrage’s target is the opposite: a password on the account, and the email alone does not open the member price. The spine records both, and says today’s code is the email shortcut.
- Recommendations: keep the shortcut only on the local demo. Before Supabase, do not add a second password stored in `runtime.json`. When the account exists, store `compteId` on the booking and stop taking the email from the query as proof.

**Demo reset is an unauthenticated wipe when the flag is on:**
- Risk: `POST /api/demo/reset` replaces the whole file with a new seed. The only gate is `process.env.DEMO_RESET === "1"` (`web/src/app/api/demo/reset/route.ts`). Playwright turns the flag on for the dev server (`playwright.config.ts`).
- Files: `web/src/app/api/demo/reset/route.ts`, `playwright.config.ts`, `web/src/lib/store.ts`
- Current mitigation: the route returns 404 when the flag is unset. There is no token when it is set.
- Recommendations: leave the flag off for any shared or deployed process. Do not add the route to a public Vercel project. Tests should keep using it only against the local `webServer`.

**Emails and error text travel in the URL:**
- Risk: `bookAction`, `cancelAction`, and `decideAction` put the address and the French error in the query (`web/src/lib/actions.ts`). Access logs and the next page’s referrer can store them. `?erreur=` is rendered as text (`web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`, `web/src/app/seances/[id]/page.tsx`). React escapes it, so it is not HTML injection. It is still an open string on the page.
- Files: `web/src/lib/actions.ts`, `web/src/app/moi/page.tsx`, `web/src/app/seances/[id]/page.tsx`
- Current mitigation: errors are chosen from a fixed set inside `orders.ts` for the real flows. A hand-written query can show other text.
- Recommendations: keep rendering the string as text. Prefer a short error code in the query and map it to copy on the server.

**Member price is a lookup on a published address:**
- Risk: `memberByEmail` marks the booking `member: true` and charges `memberPriceCents` when the email matches `db.members`. The seed member is the address shown in the UI. No password, no expiry.
- Files: `web/src/lib/store.ts`, `web/src/lib/orders.ts`, `web/src/lib/seed.ts`, `web/src/content/habit.ts`
- Current mitigation: one hard-coded member, prices in cents, no payment capture. The cadrage says this shortcut ends when the account exists.
- Recommendations: do not add more members to the JSON file as a stand-in for auth. Email check stays case-folded (`book` lowercases before `memberByEmail`).

**No rate limit, no size cap, weak email check:**
- Risk: `book` accepts any first name and any string that contains `@` and `.` after trim. Each success appends a row and rewrites the whole file. The desk and the home page render every remaining row.
- Files: `web/src/lib/orders.ts`, `web/src/lib/store.ts`, `web/src/app/page.tsx`, `web/src/app/accueil/page.tsx`
- Current mitigation: local demo, one process, tiny seed.
- Recommendations: cap name length and reject a booking that does not pass a real email check before the file store is on a shared host. Do not add a payment form here.

## Performance Bottlenecks

**Every mutation rewrites the whole JSON file synchronously:**
- Problem: `write` uses `fs.writeFileSync` of the entire `Db` (`web/src/lib/store.ts`). `listSessions`, `deskList`, and `bookingsForEmail` parse the whole file and sort in memory.
- Files: `web/src/lib/store.ts`, `web/src/lib/orders.ts`
- Cause: one document, pretty-printed with `JSON.stringify(db, null, 2)`, read from disk on every request (`readDb` always hits the filesystem so the demo cannot go stale).
- Improvement path: leave it while the file holds the seed plus a handful of demo bookings. When Supabase replaces it, query the session list and the email’s bookings separately. Do not cache the file in a module global: a second process would not see writes.

**Session detail reads the file twice:**
- Problem: `getSession` and `shoesForSize` each call `readDb` (`web/src/app/seances/[id]/page.tsx`).
- Files: `web/src/app/seances/[id]/page.tsx`, `web/src/lib/orders.ts`
- Cause: two helpers, no shared snapshot argument.
- Improvement path: one `readDb` per request when this page is next edited. Pass the `Db` into the pure helpers. The gap between the two reads can show a shoe that `book` then rejects as taken.

**Home and desk scan every booking to compute spots:**
- Problem: `spotsLeft` and `isHeld` walk `db.bookings` per session and per shoe (`web/src/lib/store.ts`). `withMeta` also calls `Date.now()` per session.
- Files: `web/src/lib/store.ts`, `web/src/lib/orders.ts`
- Cause: no index. Fine at seed size (4 sessions, 5 shoes, 2 bookings).
- Improvement path: index by `sessionId` and `shoeId` only if a theme loads a real catalogue. Do not precompute spots into the file; they go stale when a booking changes.

## Fragile Areas

**`web/src/lib/store.ts` and `web/src/lib/orders.ts`:**
- Files: `web/src/lib/store.ts`, `web/src/lib/orders.ts`, `web/src/lib/seed.ts`, `web/src/lib/types.ts`
- Why fragile: the queue, the clock, the member rule, spot counts, and the sale decision live in these files. `spotsLeft` counts only `status === "reserved"`. `isHeld` is the same. `isKept` removes a shoe after “Je garde”. A status that is neither reserved nor kept frees the shoe and the seat. `sessionEnd` is `startsAt + durationMin`. Seed timestamps come from `setHours` in the server’s local zone (`web/src/lib/seed.ts`) while `when` formats with `timeZone: "Europe/Paris"` (`web/src/lib/format.ts`). CI runs on UTC, so a displayed hour shifts even when the instant is right. `resetDemo` and a missing file both call `createSeed()`, which moves “yesterday” and “in four days” with the clock.
- Safe modification: change data only inside `changeDb`. Keep price math in `web/src/lib/money.ts` (`keptPriceCents` is buy minus loan, both already copied onto the booking). After a store edit, run `tests/reservation.spec.ts` with `DEMO_RESET=1` and `workers` left at 1. If you assert a clock string, format the expected value in `Europe/Paris` from the same `Date` the seed used.
- Test coverage: three Playwright cases hit book/cancel, keep, and return. No test covers a full session, a taken shoe, a bad email, a cancel after the session has started, a double book, or a corrupt file.

**Shared `web/data/runtime.json` under Playwright:**
- Files: `playwright.config.ts`, `tests/reservation.spec.ts`, `web/src/lib/store.ts`, `.gitignore`
- Why fragile: every project shares one path (`STORE_PATH` or `web/data/runtime.json`). `fullyParallel` is false and `workers` is 1 because of that. `reuseExistingServer: !process.env.CI` attaches to a dev server that may have been started without `DEMO_RESET=1`. The reset route then returns 404 and `beforeEach` fails. Maquette specs do not touch this file; they open HTML via `pathToFileURL` (`tests/parity/l0-5/demo-gestes.spec.ts`, `tests/parity/l0-6/coulisses-gestes.spec.ts`).
- Safe modification: do not raise `workers` until each worker has its own `STORE_PATH`. Do not point `PLAYWRIGHT_BASE_URL` at a server that was not booted with `DEMO_RESET=1` if the spec posts to `/api/demo/reset`.
- Test coverage: reset is assumed, not asserted beyond `response.ok()`.

**Pages that must opt out of instant validation:**
- Files: `web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`, `web/next.config.ts`
- Why fragile: a new route under `web/src/app/` without `instant = false` is checked by Next 16 instant-navigation rules, and a route that copies these pages but drops `connection()` can throw on `Date.now()` at build time.
- Safe modification: copy the `readDb` / `changeDb` path. Add `export const instant = false` until the route has a real Suspense shell. There is no `loading.tsx`; the maquette’s loading and error states are not in the app.
- Test coverage: smoke only checks that `/` returns a heading “Ligne” (`tests/smoke.spec.ts`). It does not load `/seances`, `/moi`, or `/accueil`.

**Server actions and redirects:**
- Files: `web/src/lib/actions.ts`, `web/src/components/booking-card.tsx`
- Why fragile: validation errors are redirects with a query string, so the form’s field values are discarded. Success always redirects. `revalidatePath("/", "layout")` runs only after success. There is no `useActionState` and no pending state. A double click submits twice.
- Safe modification: keep redirects on these three actions so the existing tests still land on `/moi` or `/accueil`. Add the id generator before relying on a double submit.
- Test coverage: each spec clicks once.

**Design tokens live in one stylesheet:**
- Files: `web/src/app/globals.css`, `web/src/app/layout.tsx`
- Why fragile: colors are CSS variables on `:root` (`--paper`, `--ink`, `--signal`, …). Components use class names only. A hard-coded color in a page bypasses the token rule in `.cursor/rules/story-gate.mdc`. Fonts are `next/font/google` (`Newsreader`, `Public_Sans`) in `web/src/app/layout.tsx`. The build needs the font fetch.
- Safe modification: add a token in `:root` and use it. Do not add a second global stylesheet.
- Test coverage: the app has no visual regression test. The maquette hover test checks a different document (`tests/parity/l0-5/demo-gestes.spec.ts`).

## Scaling Limits

**`web/data/runtime.json` on one Node process:**
- Current capacity: the seed is 4 sessions, 5 shoes, 2 bookings, 1 member (`web/src/lib/seed.ts`). Writes are serialized in that process by `queue`.
- Limit: a second process, or a host with an ephemeral disk, drops or fails writes. Vercel is explicitly “only when someone else must open the site” (`AGENTS.md`, cadrage). The file is not the production store.
- Scaling path: one Supabase project for slots and accounts, Medusa for the shoe, behind the same `orders` functions. Do not run `next start` with multiple workers against this file.

**Spot and shoe inventory:**
- Current capacity: `session-hyrox` has `capacity: 1` and is already reserved in the seed, so the home row shows “Complet”. Other sessions have 8, 10, and 12 seats. Each shoe id can be `reserved` once and, after keep, never loaned again.
- Limit: capacity is a count of reserved rows, not a held lock across processes. Two processes can both pass `spotsLeft > 0` and both insert.
- Scaling path: the single-process queue is the only correct capacity check today. The database that replaces it needs a conditional write (seat count and shoe status in the same transaction).

**CI feedback:**
- Current capacity: pull requests run `tests/smoke.spec.ts` only (`.github/workflows/ci.yml`). The full Playwright suite, including `tests/reservation.spec.ts` and the maquette specs, runs on Monday 04:00 UTC or `workflow_dispatch`.
- Limit: a break in book, cancel, keep, or the maquette can merge and sit until the weekly job. Smoke does not post `/api/demo/reset`.
- Scaling path: keep smoke as the cheap gate, and run `tests/reservation.spec.ts` on pull requests. Leave the large maquette specs on the weekly job if runtime is the constraint.

## Dependencies at Risk

**Next.js 16.4.6 with Cache Components:**
- Risk: `cacheComponents` and `partialPrefetching` are on (`web/next.config.ts`). `instant = false` is the migration opt-out documented for this major. `web/AGENTS.md` warns that this Next.js differs from older training data. APIs used on purpose: `connection` from `next/server`, `LayoutProps<"/">` in `web/src/app/layout.tsx`, segment config `instant`.
- Impact: an upgrade that removes `instant` or changes when `connection()` opts out of prerender breaks every page that calls `Date.now()` through `orders`.
- Migration plan: read `web/node_modules/next/dist/docs/` before changing `web/next.config.ts` or deleting `instant`. Do not turn `cacheComponents` off as a drive-by.

**React 19.3.0 server actions:**
- Risk: forms post directly to `bookAction`, `cancelAction`, and `decideAction` (`web/src/lib/actions.ts`). Behavior depends on Next’s action runtime and redirect-from-action.
- Impact: a React or Next bump that changes action redirects or form POST handling breaks `tests/reservation.spec.ts`.
- Migration plan: bump `next`, `react`, and `react-dom` together (`web/package.json`). Re-run the reservation spec and smoke.

**Tailwind 4.3.3 via the Turbopack CSS loader:**
- Risk: `web/next.config.ts` sets `turbopack.root` to `web/` and a custom rule for `*.css` through `@tailwindcss/turbopack`. `web/src/app/globals.css` is plain CSS variables, not Tailwind utility markup. The loader is still required for the dev and build pipeline.
- Impact: removing the rule, or moving the config to the repo root, makes CSS fail to compile. A parent lockfile that resolves a different Tailwind breaks the loader.
- Migration plan: keep the Next config next to `web/package.json`. Upgrade `tailwindcss` and `@tailwindcss/turbopack` as a pair.

**Playwright 1.64.1 at the repo root, app deps in `web/`:**
- Risk: two lockfiles (`package-lock.json`, `web/package-lock.json`). CI runs `npm ci` and `npm ci --prefix web`. The app is not in the root workspace.
- Impact: installing only at the root does not provide `next`. Installing only in `web/` does not provide Playwright.
- Migration plan: keep both installs. Do not fold `web` into the root package without a workspace field and a single lockfile.

**Planned services are not dependencies yet:**
- Risk: Medusa, Supabase, Sanity, n8n, Resend, Docker, and Vercel are chosen in the spine and have no version and no package in `web/package.json`. `AGENTS.md` still names Neon.
- Impact: adding one of them early creates a second source of truth beside `runtime.json`.
- Migration plan: pin a version on the day that tool is installed. Until then the code path stays `web/src/lib/orders.ts` and `web/src/content/habit.ts`.

## Missing Critical Features

**Account and password:**
- Problem: the film’s form has an email and a password. The app asks for a first name and an email (`web/src/app/seances/[id]/page.tsx`). There is no session cookie and no account row beyond `{ email, firstName }` in `web/src/lib/types.ts`.
- Blocks: member price that survives a shared computer, “the email alone is not enough”, and Supabase as the only identity store. Lot 6 in the cadrage. Do not invent a password column in the JSON file.

**Shop, immediate purchase, worn-pair price:**
- Problem: the maquette covers a grid, a size with stock, a cart, a fake payment, and a cancel of the order (`tests/parity/l0-5/demo-gestes.spec.ts`). The app can only reserve a shoe onto a session and later return or keep it. No cart, no stock count other than held/kept, no worn price.
- Blocks: lot 2 of the film and the “buy as-is” path in AD-3. The app must not grow this until the maquette gate says `web/` may move.

**Messages:**
- Problem: no Resend client, no n8n workflow, no mail when a status changes. The coulisses maquette specifies nine emails (`tests/parity/l0-6/coulisses-gestes.spec.ts`).
- Blocks: confirmation, reminder, stock alert, and the Monday report. Those strings live in the HTML maquette only.

**Back offices:**
- Problem: Sanity, Medusa admin, and Supabase are not running. Copy is `web/src/content/habit.ts`. Shoes are the seed array. The in-site desk is `/accueil`.
- Blocks: changing copy without a deploy, a real catalog, and a real password. Docker is not part of this repo.

**Empty, loading, and read-error states on the app:**
- Problem: the app has an empty timetable sentence and an empty booking sentence. It has no loading skeleton and no recoverable read error. The maquette tests those states (`tests/parity/l0-5/demo-gestes.spec.ts`).
- Blocks: parity with the film’s “vide, chargement, erreur”. Adding them is UI work on `web/src/app/`, which the cadrage holds until lot 4 is accepted.

**Staff boundary on the desk:**
- Problem: `/accueil` is a normal nav link (`web/src/components/shell.tsx`). It lists every booking and can decide, and it can cancel.
- Blocks: “the desk does not cancel for the person” and any private staff view.

## Test Coverage Gaps

**Order rules have no unit tests:**
- What's not tested: `keptPriceCents`, `spotsLeft`, `availableShoes`, `sessionEnd`, email and first-name rejection, member versus trial price, cancel-after-start, decide-before-end, full session, shoe already reserved, shoe already kept, duplicate ids.
- Files: `web/src/lib/money.ts`, `web/src/lib/store.ts`, `web/src/lib/orders.ts`, `web/src/lib/seed.ts`
- Risk: a one-line change to “count kept rows as taken” or “subtract loan only for members” ships with green smoke.
- Priority: High

**App gestures outside the three happy paths:**
- What's not tested: `/seances/session-hyrox` shows Complet and no form. A bad email returns `?erreur=`. Cancelling the past session `session-course-passee` is refused. The desk does not offer Annuler. Two bookings in one reset cycle. `/api/demo/reset` returns 404 when `DEMO_RESET` is unset. Unknown session id.
- Files: `tests/reservation.spec.ts`, `tests/smoke.spec.ts`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/accueil/page.tsx`, `web/src/app/api/demo/reset/route.ts`
- Risk: the desk cancel and the open reset are invisible to CI on pull requests.
- Priority: High

**Pull-request CI does not run the reservation spec:**
- What's not tested: on push and pull request, only `tests/smoke.spec.ts` runs. `tests/reservation.spec.ts` waits for the weekly cron or a manual full suite.
- Files: `.github/workflows/ci.yml`, `docs/TESTING.md`, `tests/reservation.spec.ts`
- Risk: the only executable proof of book, cancel, keep, and return can regress for a week. The workflow comment still talks about a template stub that skips without a live app; `playwright.config.ts` always starts `npm run dev --prefix web`.
- Priority: High

**No lint or typecheck in CI:**
- What's not tested: `web` has `npm run lint` (`web/package.json`, `web/eslint.config.mjs`) and `strict` TypeScript (`web/tsconfig.json`). CI never runs them. There is no unit-test script.
- Files: `.github/workflows/ci.yml`, `web/package.json`, `web/tsconfig.json`
- Risk: a type error in `web/src/lib/orders.ts` is caught only if someone builds locally.
- Priority: Medium

**Maquette suite and app suite do not share assertions:**
- What's not tested: nothing checks that a price, a label, or a gesture in `tests/parity/l0-5/` or `tests/parity/l0-6/` matches `web/src`. The parity specs open static HTML. They pass while the app shows euros, Hyrox, and no password.
- Files: `tests/parity/l0-5/demo-gestes.spec.ts`, `tests/parity/l0-6/coulisses-gestes.spec.ts`, `web/src/lib/seed.ts`, `web/src/app/seances/[id]/page.tsx`
- Risk: “Playwright is green” is read as “the film is built”. It is not.
- Priority: Medium

**Store failure and concurrency:**
- What's not tested: corrupt JSON, reset overlapping `book`, two processes, `STORE_PATH` isolation.
- Files: `web/src/lib/store.ts`, `playwright.config.ts`
- Risk: the queue looks correct in a single-worker run and fails as soon as the process model changes.
- Priority: Medium

---

*Concerns audit: 2026-12-02*
