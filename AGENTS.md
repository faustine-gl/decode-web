# {{PROJECT_NAME}} — agents

Replace placeholders before the first agent session. Never put secrets, passwords, or API tokens in this file.

- **Projet** : `PROJECT_KIND=lab`. Démo Club Ligne. Primary frame = **Projet**, not only the app folder. Cadrage : `_bmad-output/party-mode/cadrage-demo.md`.
- **BMAD** : root = this repo (`_bmad/`). Output → `_bmad-output/`. Méthode : `docs/METHODE.md`.
- **App** : `web` · `npm run dev --prefix web` → `http://127.0.0.1:3000`. Ce site n’est pas le dessin. La démo visuelle est la maquette `_bmad-output/planning/maquettes/` → `http://127.0.0.1:8765`.
- **Auth** : pas de mot de passe. Un e-mail déjà connu dans les membres a le tarif membre. L’accueil du club est une page ouverte, pour la démo.
- **DB** : fichier local `web/data/runtime.json` via le module `web/src/lib/orders.ts`. Medusa + Neon remplaceront ce fichier. Une seule base.
- **jcode** : parallel builds = jcode + ownership + worktree — never N Cursor agents on the same checkout. Rule: `.cursor/rules/parallel-builds.mdc` · map `docs/jcode-fanout.md` · launchers `scripts/jcode-fanout/`. Fill `HOTSPOTS=` in the rule and the ownership table before any fan-out.
- **Playwright** : `npm test` at repo root.
- **Language** : talk to the owner in the project language (default: French).
- **UI anti-slop** : skills `.agents/skills/unslop` ([heydamir/unslop](https://github.com/heydamir/unslop)) and `.agents/skills/avoid-ai-design` ([funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design)). Inside an existing design system: surgical only. Provenance: `skills-lock.json`.
- **Story** : do not code until « Jusqu'au bout » is filled — gesture + inverse, icon from existing set (or « sans interface »), color = token (or « sans interface »), hover + empty/error/disabled (or « sans interface »), test of gesture and inverse. No emoji chrome. No hard-coded colors when a token exists.
- **Party mode** : first turn = **inventory existing (BUILT vs GAP)** then concrete MUST scoped to gaps (fields, gestures, modals/sheets, schema gaps, numbered tables) — not vague interrogation or a wishlist that rebuilds shipped work. Bar: `_bmad-output/party-mode/party-bar-must.md` · rules `.cursor/rules/party-must-inventory.mdc` + `.cursor/rules/parallel-builds.mdc` · override `_bmad/custom/bmad-party-mode.toml`.

## Kit source

This tree comes from **Decode Project Kit**. Upstream edits happen in the decode-work monorepo under `_templates/decode-project-kit/`, then publish to GitHub. See `MANIFEST.md`.
