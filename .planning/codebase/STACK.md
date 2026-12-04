---
last_mapped_commit: 68a339646c08e8ee827b32db22ea0f65823151ec
last_mapped_at: 2026-12-02
---
# Technology Stack

**Analysis Date:** 2026-12-02

Two trees share this repo. `docs/decisions.md` (2026-12-01) abandons `web/`: it was written before the maquettes and is not the product to extend. The current source of the product is `_bmad-output/planning/maquettes/`. The next app is not in this repo yet. The rest is the Decode Project Kit: Playwright, BMAD, GSD, and a jcode skeleton. Install and run them separately. Do not add product dependencies to the root `package.json`. Do not plan new features inside `web/`.

## Languages

**Primary:**

- TypeScript 5.9.3 (lock: `web/package-lock.json`; range `^5` in `web/package.json`) — App Router pages, server actions, and the order module under `web/src/`. Compiler target `ES2017`, `jsx: react-jsx`, `strict: true`, `noEmit: true` in `web/tsconfig.json`. Path alias `@/*` → `web/src/*`.
- TSX for UI. No `"use client"` files under `web/src/`. Pages are async server components. Mutations go through `"use server"` in `web/src/lib/actions.ts`.

**Secondary:**

- CSS — hand-written custom properties in `web/src/app/globals.css` (`--paper`, `--ink`, `--signal`, and the rest). Maquettes are static HTML with an embedded `<style>` block under `_bmad-output/planning/maquettes/`.
- JavaScript (ESM `.mjs` and CJS `.cjs`) — `web/eslint.config.mjs`; GSD tools in `.cursor/gsd-core/bin/`; skill scanners in `.agents/skills/unslop/scripts/` and `.agents/skills/avoid-ai-design/scripts/`.
- Python `>=3.11` (stdlib `tomllib` only) — BMAD resolvers in `_bmad/scripts/*.py` (declared in the script header of `_bmad/scripts/resolve_config.py`) and `scripts/jcode-fanout/launch-example.py`. No `requirements.txt` and no `pyproject.toml`.
- HTML — lot-0 prototypes in `_bmad-output/planning/maquettes/**/index.html`. `AGENTS.md` serves them on `http://127.0.0.1:8765`. There is no server script in the repo for that port.

## Runtime

**Environment:**

- Node.js `>=20.9.0`, the `engines` field of `next@16.4.6` in `web/package-lock.json`. CI pins Node 22 in `.github/workflows/ci.yml` (`actions/setup-node@v4`, `node-version: "22"`). No `.nvmrc`, no `.node-version`, no `engines` field on either `package.json`.
- Use Node 22 locally so it matches CI. Playwright’s own engine is `node: ">=20"` (`package-lock.json`, `@playwright/test@1.65.1`).
- Python 3.11+ only when running BMAD config scripts or the jcode launcher. The Next app does not call Python.
- Next dev server: `npm run dev --prefix web` → `http://127.0.0.1:3000` (`AGENTS.md`, `playwright.config.ts`). Playwright starts that command itself and passes `DEMO_RESET=1`.

**Package Manager:**

- npm. No `packageManager` field. No pnpm, yarn, or Bun lockfile.
- Lockfile: present, lockfileVersion 3, two independent trees:
  - `package-lock.json` — root package `decode-project-kit` `0.1.1` (`package.json`).
  - `web/package-lock.json` — package `web` `0.1.0` (`web/package.json`).
- Install both: `npm ci && npm ci --prefix web` (the exact CI step in `.github/workflows/ci.yml`). A root-only install does not install Next.

## Frameworks

**Core:**

- Next.js 16.4.6 — the only application framework. App Router under `web/src/app/`. Config in `web/next.config.ts`: `allowedDevOrigins: ["127.0.0.1"]`, `cacheComponents: true`, `partialPrefetching: true`, Turbopack `root` set to the `web/` directory. `web/AGENTS.md` warns this Next is not the older App Router; read `web/node_modules/next/dist/docs/` before changing framework APIs.
- React 19.3.0 and `react-dom` 19.3.0 — pinned exactly in `web/package.json`.
- `next/font/google` — `Newsreader` (display, `--font-display`) and `Public_Sans` (body, `--font-sans`) in `web/src/app/layout.tsx`. `lang="fr"`.
- `next/cache` `revalidatePath` and `next/navigation` `redirect` — `web/src/lib/actions.ts`.
- `next/server` `connection()` — forces a dynamic read before touching the JSON file (`web/src/lib/store.ts`).
- Tailwind CSS 4.3.3 and `@tailwindcss/turbopack` 4.3.3 — declared and wired as a Turbopack CSS loader in `web/next.config.ts`. No stylesheet imports Tailwind (`@import "tailwindcss"` / `@tailwind` are absent). The shipped UI is the custom properties in `web/src/app/globals.css`. Add a Tailwind import only if a new screen is actually authored in Tailwind; do not restyle the existing Club Ligne screens onto a default Tailwind theme.

**Testing:**

- Playwright (`@playwright/test`) 1.65.1 — root devDependency. Config `playwright.config.ts`: `testDir: ./tests`, `workers: 1`, `fullyParallel: false`, reporter `list`, project `chromium` / Desktop Chrome, `trace: on-first-retry`, retries 2 when `CI` is set. `webServer.command` is `npm run dev --prefix web`, timeout 120s, `reuseExistingServer` outside CI.
- Specs: `tests/smoke.spec.ts`, `tests/reservation.spec.ts`, `tests/parity/l0-5/demo-gestes.spec.ts`, `tests/parity/l0-6/coulisses-gestes.spec.ts`. Commands in root `package.json`: `npm test`, `npm run test:smoke`, `npm run test:ui`, `npm run test:report`. Contract: `docs/TESTING.md`.
- No Jest, Vitest, or `*.test.ts` unit runner in the app. `docs/TESTING.md` says pure logic belongs next to source as `*.test.ts`, but none exist yet. Do not invent a second runner for a Playwright gesture.

**Build/Dev:**

- `next dev` / `next build` / `next start` — scripts in `web/package.json`. Dev and build use Turbopack via the Next 16 default plus the `turbopack` block in `web/next.config.ts`.
- TypeScript 5.9.3 — typecheck only (`noEmit`). Next’s plugin is listed in `web/tsconfig.json`.
- ESLint 9.39.5 with `eslint-config-next` 16.4.6 — flat config `web/eslint.config.mjs` spreads `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`. Script: `npm run lint --prefix web` (`eslint`). Transitive `typescript-eslint` 8.74.0 is locked inside `web/package-lock.json`. No Prettier, Biome, or Stylelint config.
- PostCSS 8.5.23 is a dependency of Next, not a project config. There is no `postcss.config.*`.
- SWC ships inside Next (`@next/swc-*` optional packages in the lockfile). `sharp` 0.35.x is an optional Next dependency for image optimization. The app does not import `next/image`.

## Key Dependencies

**Critical:**

- `next` 16.4.6 — routing, rendering, server actions, font loading. Direct dependency of `web/package.json`.
- `react` / `react-dom` 19.3.0 — UI. No other UI kit (no shadcn, Radix, or icon package).
- Node built-ins `fs` and `path` — the only persistence client (`web/src/lib/store.ts`). There is no ORM, query builder, or database driver in either lockfile.
- `@playwright/test` 1.65.1 — the delivery gate. Root only. Do not move it into `web/package.json`; CI installs both trees and runs Playwright from the root.

**Infrastructure:**

- `@types/node` 20.19.43 in `web/package-lock.json` (range `^20`) and `@types/node` 22.20.7 in the root lock (range `^22.10.0`). Keep the web types on the Node 20 line that Next’s lock already resolved; the CI runtime is still Node 22.
- `@types/react` 19.3.3 and `@types/react-dom` 19.3.0 — locked under `web/package-lock.json`.
- GSD (`@opengsd/gsd-core` shim `.cursor/gsd-core/bin/gsd-tools.cjs`) — agent workflow tooling, not imported by `web/`. Leave it out of the Next bundle.
- BMAD — markdown skills in `.agents/skills/bmad-*` plus Python in `_bmad/scripts/`. Not a runtime of the site.
- jcode — external CLI. The repo only documents it (`docs/jcode-fanout.md`, `scripts/jcode-fanout/README.md`). It is not an npm dependency. `JCODE_MAX_WORKERS` stays ≤ 3.

## Configuration

**Environment:**

- No `.env` and no `.env.example` are in the tree. `.gitignore` ignores `.env` and `.env.*`, with an exception for `.env.example`. Do not commit values.
- Variables the running app and tests actually read:
  - `STORE_PATH` — optional override of the JSON file. Default `web/data/runtime.json` via `process.cwd()` (`web/src/lib/store.ts`). `web/data/` is gitignored.
  - `DEMO_RESET` — must be the string `"1"` or `POST /api/demo/reset` returns 404 (`web/src/app/api/demo/reset/route.ts`). Playwright sets it in `playwright.config.ts` `webServer.env`.
  - `PLAYWRIGHT_BASE_URL` — optional. Default `http://127.0.0.1:3000` (`playwright.config.ts`). CI passes the GitHub Actions variable `vars.PLAYWRIGHT_BASE_URL` (`.github/workflows/ci.yml`).
  - `CI` — Playwright `forbidOnly`, retries, and `reuseExistingServer`. Set by GitHub Actions, not by the app.
- Names listed in `docs/architecture.md` (`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SANITY_*`, `MEDUSA_*`, `RESEND_*`, `N8N_*`, `IP_HASH_SALT`, `DECODE_ALERT_EMAIL`) are not read by any file under `web/`. Do not add them until the story that wires that service.
- Cursor MCP example (not the app): `.cursor/mcp.json.example` references `DECODE_WORK_URL`, `DECODE_MCP_TOKEN`, `DECODE_WORK_WRITE`. See `docs/DECODE_WORK_MCP.md`. Copy the example to `.cursor/mcp.json` locally; that file is not the product config.

**Build:**

- `web/next.config.ts` — Next + Turbopack.
- `web/tsconfig.json` — TypeScript. Includes `next-env.d.ts` and `.next/types`.
- `web/eslint.config.mjs` — lint.
- `playwright.config.ts` — browser tests and the dev server.
- `.github/workflows/ci.yml` — Node 22, `npm ci` both trees, Chromium install, smoke vs full.
- No `vercel.json`, `Dockerfile`, `docker-compose.yml`, `postcss.config.*`, or `tailwind.config.*`.

## Platform Requirements

**Development:**

- Node 22 and npm, then `npm ci && npm ci --prefix web`.
- Playwright browsers: `npx playwright install chromium --with-deps` (CI step). Locally, Chromium is enough; the config has a single `chromium` project.
- App: `npm run dev --prefix web`. Reset of demo data is `POST /api/demo/reset` only while `DEMO_RESET=1`.
- Maquettes stay static files. Do not point the Next app at `_bmad-output/planning/maquettes/`.
- Python 3.11+ only for `_bmad/scripts/` and `scripts/jcode-fanout/launch-example.py`.
- `jcode` binary is optional and outside the repo. Parallel lanes follow `.cursor/rules/parallel-builds.mdc`.

**Production:**

- The app is not deployed from this tree. There is no hosting config, no `output: "export"`, and no platform adapter.
- Documented target, not implemented: Vercel Hobby for the Next app (`docs/brief.md`, `docs/stories/L1-1-app-vercel.md`, `docs/architecture.md`). Story L1-1 is still unchecked. Build command when that story lands: `npm run build --prefix web` then `npm run start --prefix web`, with the working directory `web/` so `STORE_PATH` and `data/runtime.json` resolve.
- The local JSON file is a single-process file (`web/src/lib/store.ts` serializes writes on an in-memory queue). It is the wrong store for more than one server instance. The replacement named in code is the `orders` module boundary (`web/src/lib/orders.ts`: “Medusa remplacera ce module”). `AGENTS.md` says Medusa + Neon replace `web/data/runtime.json` as one database. `docs/architecture.md` and `docs/brief.md` instead specify Supabase for accounts and bookings, Medusa Cloud for the shop, and list Neon as a stack-page fiche only (`docs/brief.md`, “En fiche seulement”). Follow `docs/architecture.md` for new services. Do not add a Neon client because `AGENTS.md` mentions it.
- Documented companion runtimes that are also absent from the tree: Supabase (Postgres), Medusa Cloud, Sanity, Resend, n8n inside Docker on an Oracle Always Free VM (`docs/architecture.md`). `docker/` and `n8n/workflows/` are named as lot-3 paths and do not exist yet.

---

*Stack analysis: 2026-12-02*
