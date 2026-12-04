---
last_mapped_commit: 68a339646c08e8ee827b32db22ea0f65823151ec
last_mapped_at: 2026-12-02
---
# External Integrations

**Analysis Date:** 2026-12-02

Nothing under `web/src/` calls a third-party API. Booking, member price, and shoe stock are a JSON file behind `web/src/lib/orders.ts`. The seven services in `docs/architecture.md` and `docs/brief.md` are the named target. They have no SDK, no client file, and no env reads. Add a service only inside the module that already owns that data, and keep screens calling `web/src/lib/orders.ts` (or a new sibling module) rather than the vendor SDK.

## APIs & External Services

**Wired from application code:**

- Google Fonts, via `next/font/google` — display and body faces for the live app.
  - SDK/Client: `next` 16.4.6 (`Newsreader`, `Public_Sans` in `web/src/app/layout.tsx`). Next downloads the fonts at build time. Do not add a `<link>` to `fonts.googleapis.com` in the app.
  - Auth: none.
- Google Fonts stylesheet — lot-0 maquettes only.
  - SDK/Client: none. `_bmad-output/planning/maquettes/index.html` (and the sibling HTML files) load `https://fonts.googleapis.com/css2?family=Barlow+Condensed` and `Inter`.
  - Auth: none. Leave those links in the static prototypes. The Next app uses different families.

**Named in the architecture, not imported anywhere under `web/` or `tests/`:**

- Supabase — accounts, sessions, bookings, prospects, slots, counters, IP limit, realtime journal. Specified in `docs/architecture.md` (tables `comptes`, `seances`, `reservations`, `prospects`, `creneaux`, `compteurs`, `limites`) and `docs/stories/L1-2-supabase-comptes.md`.
  - SDK/Client: not installed. No `@supabase/supabase-js` in `web/package.json` or `package-lock.json`.
  - Auth: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (names only, `docs/architecture.md` section “Variables”).
- Medusa Cloud — shop catalog, cart, order. `web/src/lib/orders.ts` says this module is the seam Medusa will replace. Stories: `docs/lots.md` lot 2 (L2-1, L2-2).
  - SDK/Client: not installed.
  - Auth: `MEDUSA_BACKEND_URL`, `MEDUSA_PUBLISHABLE_KEY`, `MEDUSA_ADMIN_TOKEN`. The admin token is specified for the Oracle n8n workflows, not for the browser (`docs/architecture.md`).
- Sanity — agency copy and the `apparence` theme. Lot 2 in `docs/brief.md`.
  - SDK/Client: not installed. Copy today is the TypeScript module `web/src/content/habit.ts`.
  - Auth: `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_TOKEN`.
- Resend — transactional email. Story `docs/stories/L1-4-email-confirmation.md`. The app never sends mail; booking ends in `redirect()` (`web/src/lib/actions.ts`).
  - SDK/Client: not installed.
  - Auth: `RESEND_API_KEY`, `RESEND_FROM`, `DECODE_ALERT_EMAIL`.
- n8n — four workflows plus appointment confirm/reminder. Described in `docs/architecture.md` (“Les 4 workflows n8n”). Export path `n8n/workflows/` does not exist.
  - SDK/Client: not installed. No HTTP calls to an n8n base URL.
  - Auth: `N8N_BASE_URL`, `N8N_API_KEY`.
- Vercel Web Analytics — page views, explicitly not copied into `compteurs` (`docs/architecture.md`). No `@vercel/analytics` import.
- Decode Work MCP — optional Cursor tool, not the website. Host `https://decode-work.fr` in `docs/DECODE_WORK_MCP.md` and `.cursor/mcp.json.example`.
  - SDK/Client: external `node` process, path placeholder `/ABSOLUTE/PATH/to/decode-work-mcp/run.mjs`. Package repo named in the doc: `D-Code-Mrc/decode-work-mcp`.
  - Auth: `DECODE_MCP_TOKEN`. `DECODE_WORK_WRITE` defaults to `0`.

**Explicitly not in the connected set:**

- Neon, Webflow, Payload, Strapi, Shopify, Squarespace, Vendure, Make, Zapier, Power Automate, HubSpot, Twenty, Airtable, Pennylane, Metabase, Cloudflare — “En fiche seulement” in `docs/brief.md`. Do not add clients for them.
- `AGENTS.md` still says “Medusa + Neon remplaceront ce fichier.” That line disagrees with `docs/architecture.md`. The architecture document is the one that names env vars and tables. Do not introduce `@neondatabase/serverless`.

## Data Storage

**Databases:**

- Local JSON file, one document, no server.
  - Connection: `STORE_PATH`, or `path.join(process.cwd(), "data", "runtime.json")` in `web/src/lib/store.ts`. With `npm run dev --prefix web`, the file is `web/data/runtime.json`. That directory is gitignored (`.gitignore`).
  - Client: `fs.readFileSync` / `fs.writeFileSync`. Seed on first read via `createSeed()` in `web/src/lib/seed.ts`. Shape is `Db` in `web/src/lib/types.ts` (`members`, `sessions`, `shoes`, `bookings`).
  - Writes are serialized on a module-level promise queue in `web/src/lib/store.ts` (`mutate`). Call `changeDb` / `readDb`, which also `await connection()` so Next does not cache the file across requests. Do not read the file from a React component.
- Public API of the store is `web/src/lib/orders.ts`: `listSessions`, `getSession`, `shoesForSize`, `book`, `bookingsForEmail`, `deskList`, `cancelBooking`, `decide`, `resetDemo`. Screens import this module only (`web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`, `web/src/lib/actions.ts`).
- Postgres is the documented future (Supabase for the app, Medusa Cloud’s own database for the shop). No `DATABASE_URL`, no `pg`, no Prisma, no Drizzle.

**File Storage:**

- Local filesystem only. The JSON store above. No S3, Blob, or `public/` upload route. Static maquettes stay in `_bmad-output/planning/maquettes/`.

**Caching:**

- No Redis, no KV, no HTTP cache service.
- Next `cacheComponents: true` and `partialPrefetching: true` in `web/next.config.ts`. Dynamic data opts out through `connection()` in `web/src/lib/store.ts`. After a mutation, `revalidatePath("/", "layout")` in `web/src/lib/actions.ts`.
- Home sets `export const instant = false` in `web/src/app/page.tsx`. Keep new pages that read `orders` dynamic the same way.

## Authentication & Identity

**Auth Provider:**

- Custom email match, no password, no session cookie, no OAuth.
  - Implementation: `memberByEmail` in `web/src/lib/store.ts` compares the trimmed, lower-cased address to `db.members`. A known address gets `member: true` and `session.memberPriceCents` inside `book()` (`web/src/lib/orders.ts`). Unknown addresses still book, at `trialPriceCents`. `AGENTS.md` states this on purpose for the demo.
  - “My bookings” is the query string `?email=` on `/moi`, set by `bookAction` after a successful `book` (`web/src/lib/actions.ts`). There is no login form and no `Set-Cookie`.
  - Validation is local: first name required; email must contain `@` and `.` (`book()`).
- Supabase Auth (email + password, roles `essai` / `membre`, table `comptes`) is specified in `docs/architecture.md` and is not implemented. Do not add a password field to `runtime.json` while that story is unbuilt.

## Monitoring & Observability

**Error Tracking:**

- None. No Sentry, OpenTelemetry package, or `console` calls under `web/src/`. Next lists `@opentelemetry/api` as an optional peer (`web/package-lock.json`); it is not installed.
- User-facing failures are French strings returned as `{ error }` from `web/src/lib/orders.ts`, then `redirect` onto `?erreur=` (`web/src/lib/actions.ts`). Keep that shape when replacing the store.

**Logs:**

- Process stdout from `next dev` only. The JSON writer does not log. CI logs are the GitHub Actions job log for Playwright (`reporter: "list"` in `playwright.config.ts`).

## CI/CD & Deployment

**Hosting:**

- Not configured. No `vercel.json`, no `.vercel/`, no Docker, no fly.toml, no platform env in the app.
- Target written in `docs/brief.md` and `docs/stories/L1-1-app-vercel.md`: Vercel Hobby, one preview per pull request, production not commercial (Hobby terms called out in the brief). Story checkboxes are still open.
- n8n’s future host is an Oracle Always Free VM running Docker (`docs/architecture.md`). `docker/docker-compose.yml` is named as a lot-3 file and is not in the repo.

**CI Pipeline:**

- GitHub Actions, `.github/workflows/ci.yml`, name “CI (smoke / full)”.
  - `push` to `main` and every `pull_request`: job Smoke, 10 min, `npx playwright test tests/smoke.spec.ts`.
  - `schedule` cron `0 4 * * 1` (Monday 04:00 UTC): job Full, 45 min, `npx playwright test`.
  - `workflow_dispatch` input `suite`: `smoke` or `full`.
  - Concurrency group `ci-${{ github.workflow }}-${{ github.ref }}-${{ github.event_name }}` with `cancel-in-progress: true`.
  - Runner `ubuntu-latest`, Node 22, `npm ci` at repo root and `npm ci --prefix web`, then `npx playwright install chromium --with-deps`.
  - `PLAYWRIGHT_BASE_URL` comes from the repository variable `vars.PLAYWRIGHT_BASE_URL`. Empty means the config default `http://127.0.0.1:3000`, and `webServer` still boots the app.
- No deploy job, no release workflow, no container publish.

## Environment Configuration

**Required env vars:**

- None are required to boot. Defaults cover local dev and Playwright.
- `DEMO_RESET` — set to `1` to enable `POST /api/demo/reset` (`web/src/app/api/demo/reset/route.ts`). Playwright’s `webServer.env` sets it. Leave it unset in any shared deployment so the route stays 404.
- `STORE_PATH` — optional absolute path for the JSON file (`web/src/lib/store.ts`).
- `PLAYWRIGHT_BASE_URL` — optional test origin (`playwright.config.ts`, `.github/workflows/ci.yml`).
- `CI` — set by the CI runner; read only by Playwright.

**Secrets location:**

- Gitignored `.env` and `.env.*` (`.gitignore`). No `.env.example` file is present, so there is no committed template.
- Architecture names live as a list in `docs/architecture.md` and are not loaded by the app. When a story adds one, put the name in a new `.env.example` and the value only in the host’s secret store. Do not write tokens into `docs/`, `AGENTS.md`, or `web/src/`.
- `MEDUSA_ADMIN_TOKEN` and the n8n keys are specified to stay on the Oracle machine (`docs/architecture.md`).
- MCP token `DECODE_MCP_TOKEN` is a developer PAT for Cursor, documented in `docs/DECODE_WORK_MCP.md`, not an app secret.

## Webhooks & Callbacks

**Incoming:**

- `POST /api/demo/reset` — `web/src/app/api/demo/reset/route.ts`. Calls `resetDemo()` from `web/src/lib/orders.ts`, which rewrites the JSON file from `createSeed()`. Response `404` body `disabled` unless `DEMO_RESET=1`. Response `{ ok: true }` when enabled. No signature, no shared secret beyond that flag. Not a vendor webhook.
- No other `web/src/app/api/**/route.ts` file. No Stripe, Supabase, Resend, or n8n receiver.

**Outgoing:**

- None from the Next server. `book`, `cancelBooking`, and `decide` only mutate the JSON file.
- Font fetches are build-time (`next/font`) or browser stylesheet loads in the maquettes.
- Future outgoing calls, still unbuilt, are listed in `docs/architecture.md`: Next → Supabase, Medusa, Sanity, Resend, n8n; n8n → Supabase, Medusa, Resend; the browser → Supabase Realtime on `reservations` and `seances` only. Add those calls behind the existing module boundary. Do not call `fetch` from `web/src/app/**/page.tsx`.

---

*Integration audit: 2026-12-02*
