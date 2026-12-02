---
last_mapped_commit: 68a339646c08e8ee827b32db22ea0f65823151ec
last_mapped_at: 2026-12-02
---
# Codebase Structure

**Analysis Date:** 2026-12-02

## Directory Layout

```
decode-web/
├── web/                         # Runnable Next.js app (Club Ligne loan demo)
│   ├── src/app/                 # App Router pages, layout, global CSS, one API route
│   ├── src/components/          # Shell and booking card
│   ├── src/content/             # Habit copy
│   ├── src/lib/                 # Orders facade, file store, seed, money, dates
│   ├── data/                    # runtime.json (generated, gitignored)
│   ├── public/                  # Default Next SVG assets, unused by the club UI
│   ├── package.json             # next, react, tailwind
│   ├── next.config.ts
│   ├── tsconfig.json            # path alias @/* → ./src/*
│   └── eslint.config.mjs
├── tests/                       # Playwright, driven from the repo root
│   └── parity/                  # One folder per story slug
├── docs/                        # Brief, decisions, December architecture, stories
│   └── stories/                 # L0-* and L1-* story files
├── _bmad-output/                # BMAD artifacts (cadrage, maquettes, spines)
│   ├── planning/maquettes/      # Visual prototype (static HTML)
│   ├── planning/architecture/   # November spine (not the December contract)
│   ├── party-mode/
│   └── stories/
├── _bmad/                       # BMAD install: config, scripts, team overrides
├── projets/                     # Static vitrine page, not a Next route
├── scripts/jcode-fanout/        # Parallel-lane launcher skeleton
├── .cursor/                     # Rules, commands, GSD install, skills
├── .agents/skills/              # BMAD skills plus unslop, avoid-ai-design, dev
├── .github/workflows/ci.yml     # Playwright smoke / full
├── .planning/codebase/          # These maps
├── playwright.config.ts         # Boots web/ on 127.0.0.1:3000
├── package.json                 # Root scripts are Playwright only
├── AGENTS.md                    # Agent briefing for this repo
└── MANIFEST.md                  # Decode Project Kit version and generated-vs-edit map
```

`node_modules/` exists at the repo root and under `web/`. `web/.next/` is generated. `test-results/` is generated. None of those are source.

## Directory Purposes

**`web/src/app/`:**
- Purpose: HTTP surface of the running demo.
- Contains: Route `page.tsx` files, the root layout, global CSS, the reset route.
- Key files: `web/src/app/page.tsx`, `web/src/app/seances/[id]/page.tsx`, `web/src/app/moi/page.tsx`, `web/src/app/accueil/page.tsx`, `web/src/app/layout.tsx`, `web/src/app/globals.css`, `web/src/app/api/demo/reset/route.ts`

**`web/src/components/`:**
- Purpose: Shared React UI. Two files, both server components.
- Contains: `web/src/components/shell.tsx`, `web/src/components/booking-card.tsx`
- Key files: Those two. There is no `ui/` kit and no CSS modules.

**`web/src/lib/`:**
- Purpose: Domain and persistence for the running demo.
- Contains: Facade, store, types, seed, money, date format, server actions.
- Key files: `web/src/lib/orders.ts`, `web/src/lib/store.ts`, `web/src/lib/actions.ts`, `web/src/lib/types.ts`, `web/src/lib/seed.ts`, `web/src/lib/money.ts`, `web/src/lib/format.ts`

**`web/src/content/`:**
- Purpose: Club words that are not domain rules.
- Contains: `web/src/content/habit.ts` only.
- Key files: `web/src/content/habit.ts`

**`web/data/`:**
- Purpose: The live JSON database created on first read.
- Contains: `runtime.json` when the app or the tests have run.
- Key files: `web/data/runtime.json` (gitignored via `web/data/` in `.gitignore`)

**`docs/`:**
- Purpose: Product contract and method. Story L0-3's architecture is here, not in `web/`.
- Contains: Markdown only.
- Key files: `docs/architecture.md`, `docs/brief.md`, `docs/decisions.md`, `docs/lots.md`, `docs/parking.md`, `docs/textes.md`, `docs/METHODE.md`, `docs/jcode-fanout.md`, `docs/TESTING.md`, `docs/stories/`

**`docs/stories/`:**
- Purpose: One story per file. `.cursor/rules/cadrage.mdc` says an agent codes only the story it was given.
- Contains: `L0-1` through `L0-7`, `L1-1` through `L1-5`, plus `docs/stories/_modele.md`.
- Key files: `docs/stories/L0-3-architecture.md` (points at `docs/architecture.md`), `docs/stories/_modele.md`

**`_bmad-output/planning/maquettes/`:**
- Purpose: The drawing. `DESIGN.md` in that folder says the Next app is not the screen to review.
- Contains: HTML screens, JPG stills, `DESIGN.md`, a local `.gitignore`.
- Key files: `_bmad-output/planning/maquettes/index.html`, `demo/index.html`, `coulisses/index.html`, `agence/index.html`, `figma-frames.html`, `DESIGN.md`

**`_bmad-output/planning/`:**
- Purpose: BMAD planning leftovers from 27 November and the product PRD/epics.
- Contains: `architecture.md` (November three-layer note; `docs/architecture.md` says it no longer applies), `prd.md`, `epics.md`, `ux-designs/`, `architecture/architecture-Site_Vitrine-2026-11-27/`
- Key files: `_bmad-output/planning/architecture.md`, `_bmad-output/planning/architecture/architecture-Site_Vitrine-2026-11-27/ARCHITECTURE-SPINE.md`

**`_bmad-output/party-mode/`:**
- Purpose: Party bar and the November cadrage note.
- Contains: `party-bar-must.md`, `cadrage-demo.md` (header says it is historical; current frame is `docs/brief.md`).
- Key files: `_bmad-output/party-mode/party-bar-must.md`

**`_bmad/`:**
- Purpose: Installed BMAD method, team overrides, memlog scripts.
- Contains: `config.toml`, `config.user.toml`, `custom/*.toml`, `scripts/*.py`, `core/`, `bmm/`
- Key files: `_bmad/custom/bmad-party-mode.toml`, `_bmad/custom/config.toml`, `_bmad/scripts/memlog.py`

**`tests/`:**
- Purpose: End-to-end proof of the running app.
- Contains: Specs and `tests/parity/<slug>/`.
- Key files: `tests/smoke.spec.ts`, `tests/reservation.spec.ts`, `tests/parity/l0-5/demo-gestes.spec.ts`, `tests/parity/l0-6/coulisses-gestes.spec.ts`

**`.cursor/rules/`:**
- Purpose: Always-on agent constraints.
- Contains: `cadrage.mdc`, `story-gate.mdc`, `party-must-inventory.mdc`, `parallel-builds.mdc`
- Key files: Those four.

**`.cursor/gsd-core/` and `.cursor/skills/`:**
- Purpose: Installed GSD runner and command skills. Not product code.
- Contains: Workflows, templates, `bin/gsd-tools.cjs`, one skill directory per command.
- Key files: `.cursor/gsd-core/bin/gsd-tools.cjs`. Do not add Club Ligne features here.

**`.agents/skills/`:**
- Purpose: Project skills (BMAD, UI, Playwright, dev). Vendored; provenance in `skills-lock.json`.
- Contains: One directory per skill with `SKILL.md`.
- Key files: `.agents/skills/unslop/SKILL.md`, `.agents/skills/avoid-ai-design/SKILL.md`, `.agents/skills/bmad-architecture/SKILL.md`, `.agents/skills/playwright-cli/SKILL.md`

**`scripts/jcode-fanout/`:**
- Purpose: Example lane launcher. The ownership table in `docs/jcode-fanout.md` is still the example row.
- Contains: `launch-example.py`, `prompts/lane-example.txt`, `README.md`, gitignored `logs/`.
- Key files: `scripts/jcode-fanout/README.md`

**`projets/`:**
- Purpose: Empty public vitrine described by `README.md`.
- Contains: `projets/index.html` only.
- Key files: `projets/index.html`

## Key File Locations

**Entry Points:**
- `web/src/app/layout.tsx`: Root layout, fonts, `<html lang="fr">`
- `web/src/app/page.tsx`: `GET /` timetable
- `web/src/app/seances/[id]/page.tsx`: `GET /seances/:id` booking form
- `web/src/app/moi/page.tsx`: `GET /moi` e-mail lookup
- `web/src/app/accueil/page.tsx`: `GET /accueil` desk
- `web/src/app/api/demo/reset/route.ts`: `POST /api/demo/reset`
- `web/src/lib/actions.ts`: `bookAction`, `cancelAction`, `decideAction`
- `playwright.config.ts`: Test runner and the dev-server command
- `_bmad-output/planning/maquettes/index.html`: Prototype entry
- `projets/index.html`: Static vitrine

**Configuration:**
- `web/package.json`: App dependencies and `dev` / `build` / `start` / `lint`
- `web/next.config.ts`: `cacheComponents`, `partialPrefetching`, `allowedDevOrigins`, Turbopack root
- `web/tsconfig.json`: `@/*` maps to `./src/*` inside `web/` only
- `web/eslint.config.mjs`: Next ESLint config
- `package.json`: Root name `decode-project-kit`; scripts `test`, `test:smoke`, `test:ui`, `test:report`
- `playwright.config.ts`: `testDir` `./tests`, Chromium, `baseURL` from `PLAYWRIGHT_BASE_URL` or `http://127.0.0.1:3000`, `DEMO_RESET=1` on the web server
- `.github/workflows/ci.yml`: Node 22, `npm ci` plus `npm ci --prefix web`
- `.gitignore`: Ignores `.env`, `.env.*`, `web/data/`, `test-results/`, `playwright-report/`
- `web/.gitignore`: Ignores `.next/`, `.env*`, `.vercel`
- `AGENTS.md`: App dir, auth note, JSON store path, party and story rules
- `_bmad/config.toml` and `_bmad/custom/config.toml`: BMAD project config
- `.cursor/mcp.json.example`: MCP example (edit-me per `MANIFEST.md`). Do not put secrets in it.

**Core Logic:**
- `web/src/lib/orders.ts`: Commands and view models
- `web/src/lib/store.ts`: File I/O and the mutation queue
- `web/src/lib/types.ts`: Domain types
- `web/src/lib/seed.ts`: Deterministic-enough demo data (dates are relative to "today" via `setDate`)
- `web/src/lib/money.ts`: Centime display and keep price
- `web/src/content/habit.ts`: Product name and practice labels
- `docs/architecture.md`: Authoritative December architecture prose
- `docs/decisions.md`: Dated decisions, including the line that abandons `web/`

**Testing:**
- `tests/smoke.spec.ts`: Home responds and the level-1 heading contains "Ligne"
- `tests/reservation.spec.ts`: Book and cancel, member keep, desk return; resets via the API first
- `tests/parity/l0-5/demo-gestes.spec.ts`: Lot 0 demo gestures
- `tests/parity/l0-6/coulisses-gestes.spec.ts`: Lot 0 coulisses gestures
- `playwright.config.ts`: Shared config. There is no unit-test runner in either `package.json`.

## Naming Conventions

**Files:**
- React and TypeScript files: kebab-case (`booking-card.tsx`, `orders.ts`). One component per file, named export matching the role (`Shell`, `BookingCard`).
- Routes: a folder under `web/src/app/` with `page.tsx`. Dynamic segments use brackets (`seances/[id]`).
- URL segments are French singular or the product phrase: `/seances`, `/moi`, `/accueil`.
- Stories: `docs/stories/L{lot}-{n}-{slug}.md` (example `docs/stories/L0-3-architecture.md`).
- Playwright: `tests/<name>.spec.ts` or `tests/parity/<slug>/<name>.spec.ts`.
- Maquette screens: `index.html` inside a French folder (`demo`, `coulisses`, `agence`).
- CSS: one global file, class names are short English nouns (`.timetable`, `.row`, `.card`, `.alert`, `.quiet`). No CSS-module filenames.

**Directories:**
- App source stays under `web/src/` with the four buckets `app`, `components`, `content`, `lib`.
- Do not add `web/src/services`, `web/src/hooks`, or `web/src/utils`. A helper that is pure goes to `web/src/lib/`. A helper that touches the file goes through `orders.ts`.
- Agent process files stay in `_bmad/`, `_bmad-output/`, `docs/`, `.cursor/`, `.agents/`. Product behavior does not start there.
- Parallel story tests use a new folder `tests/parity/<slug>/` and do not overwrite another slug (`.cursor/rules/parallel-builds.mdc`).

**Symbols:**
- Functions and variables: camelCase (`spotsLeft`, `bookAction`, `shoesForSize`).
- Types: PascalCase (`Booking`, `SessionRow`, `BookingView`).
- String unions for status and practice: lowercase English (`"reserved" | "returned" | "kept" | "cancelled"`, `"course" | "crossfit" | "hyrox"`).
- Seed ids: `{kind}-{slug}` (`session-crossfit`, `shoe-route-42`, `booking-lea`).
- `data-testid`: kebab case, id appended when the row is dynamic (`session-${id}`, `booking-${id}`, `shoe-${id}`, `keep-${id}`, `return-${id}`, `cancel-${id}`).

**Imports:**
- Inside `web/`, use the `@/` alias for anything outside the current directory (`@/lib/orders`, `@/components/shell`, `@/content/habit`).
- Relative imports stay inside `web/src/lib/` (`./store`, `./money`, `./types`).
- The repo root has no TypeScript path alias. Playwright specs import `@playwright/test` only.

## Where to Add New Code

**New feature on the running demo (loan, return, keep):**
- Primary code: a function in `web/src/lib/orders.ts`, types in `web/src/lib/types.ts`, seed rows in `web/src/lib/seed.ts` when the demo must show the case on a fresh reset.
- Mutation entry: a server action in `web/src/lib/actions.ts` that redirects with `erreur` on failure and calls `revalidatePath("/", "layout")` on success.
- UI: a `page.tsx` under `web/src/app/<segment>/` or an edit to `web/src/components/booking-card.tsx`. Wrap pages in `Shell`.
- Styles: classes in `web/src/app/globals.css` using the existing variables. Do not add a second stylesheet and do not paste maquette hex (`#3d48ff`) into this file.
- Copy that names the club: `web/src/content/habit.ts`.
- Tests: `tests/reservation.spec.ts` or a new `tests/<gesture>.spec.ts` that POSTs `/api/demo/reset` first. Cover the gesture and the inverse.
- This tree is the one `docs/decisions.md` (2026-12-01) says is abandoned. Use it only when the assigned story explicitly changes the demo that Playwright already runs.

**New feature for the December contract (`docs/architecture.md`):**
- Do not add it under the loan-shoe functions in `web/src/lib/orders.ts`.
- The contract's home is `docs/architecture.md` until a story introduces code. Screen behavior (read, write, empty, Supabase pause, n8n pause) is already tabulated there; implement that table rather than inventing a parallel shape.
- When code starts, keep the same facade shape this repo already uses: pages call one module, that module is the only writer, client components do not hold credentials. `docs/architecture.md` names Next.js as that writer.
- Env var names are listed in `docs/architecture.md`. Values stay out of git (`.gitignore` ignores `.env` and `.env.*`). No `.env.example` is present.
- Story text stays in `docs/stories/`. Ideas outside the story go to `docs/parking.md` (`.cursor/rules/cadrage.mdc`).

**New maquette screen:**
- Implementation: a new HTML file under `_bmad-output/planning/maquettes/`, linked from `_bmad-output/planning/maquettes/index.html`.
- Tokens and type for that plane are the `:root` block and the Google fonts link in that `index.html` (paper, cobalt, Barlow Condensed, Inter), as `DESIGN.md` in the same folder describes.
- Do not import that HTML from `web/src`.

**New component or module:**
- Shared club UI: `web/src/components/<kebab-name>.tsx`
- Domain command: export it from `web/src/lib/orders.ts`
- Pure formatting: `web/src/lib/format.ts` or `web/src/lib/money.ts`
- A new persistence mechanism replaces the body of `web/src/lib/store.ts` and keeps the `orders.ts` signatures. Pages stay on `orders.ts`.

**Utilities:**
- Shared helpers: `web/src/lib/`. No `web/src/utils/`.
- Date display: `when()` in `web/src/lib/format.ts` (French, `Europe/Paris`).
- Money display: `euro()` in `web/src/lib/money.ts`. Amounts in code are centimes.

**New agent process doc:**
- Method and decisions: `docs/`
- BMAD overrides: `_bmad/custom/`
- Generated kit files listed in `MANIFEST.md` stay as the kit published them unless the story says to fork them.

**Tests for a parallel lane:**
- Specs: `tests/parity/<slug>/` only. Do not edit another slug's spec in the same lane.
- Ownership must be a row in `docs/jcode-fanout.md` before a second lane starts. Hot files (`web/src/app/globals.css`, anything already claimed) stay sequential.

## Special Directories

**`web/data/`:**
- Purpose: Generated JSON store for the demo.
- Generated: Yes, by `read()` in `web/src/lib/store.ts` or by `resetDemo`.
- Committed: No.

**`web/.next/`:**
- Purpose: Next build and dev output.
- Generated: Yes.
- Committed: No (`web/.gitignore`).

**`web/public/`:**
- Purpose: Static files Next would serve from `/`. The club pages do not reference `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, or `window.svg`.
- Generated: No (Create Next App leftovers).
- Committed: Yes.

**`node_modules/` (root and `web/`):**
- Purpose: Installed packages. Two installs: root for Playwright, `web/` for Next.
- Generated: Yes (`npm ci`, `npm ci --prefix web`).
- Committed: No.

**`test-results/` and `playwright-report/`:**
- Purpose: Playwright output.
- Generated: Yes.
- Committed: No.

**`.planning/`:**
- Purpose: GSD codebase maps and later planning state.
- Generated: Written by mapper agents.
- Committed: Intended for the planning workflow. Do not put secrets here.

**`_bmad/render/`:**
- Purpose: BMAD render workspace.
- Generated: Tool output.
- Committed: Ignored (`_bmad/render/.gitignore`).

**`scripts/jcode-fanout/logs/`:**
- Purpose: Lane logs and pid files.
- Generated: Yes, when a launcher runs.
- Committed: No (`.gitignore` ignores `*.log` and `*.pid` there).

**`.cursor/gsd-core/`:**
- Purpose: Vendored GSD core (version file at `.cursor/gsd-core/VERSION`).
- Generated: Installed with GSD, not by the Next build.
- Committed: Yes, as part of the tool install. Product changes do not belong in it.

**`.env` / `.env.*`:**
- Purpose: Secrets and local overrides, if a developer creates them. None are required to boot the current `web/` demo. `STORE_PATH` and `DEMO_RESET` are the only variables `web/src` reads.
- Generated: Local only.
- Committed: No. Do not quote their contents into docs.

---

*Structure analysis: 2026-12-02*
