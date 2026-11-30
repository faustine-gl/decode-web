# Bootstrap — 15 minutes

## 1. Placeholders

Edit `AGENTS.md`:

- `{{PROJECT_NAME}}`, `{{PROJECT_KIND}}`, `{{APP_DIR}}`, `{{DEV_URL}}`, `{{DB_NOTES}}`

Optional Decode Work MCP: copy `.cursor/mcp.json.example` → `.cursor/mcp.json`, set absolute path to `decode-work-mcp/run.mjs`, keep `DECODE_WORK_WRITE=0` until a short write window. See `docs/DECODE_WORK_MCP.md`.

## 2. Hot-spots

Edit `.cursor/rules/parallel-builds.mdc` — fill `HOTSPOTS=` with paths that must never run in parallel (shared CSS, shell, settings layout…).

## 3. Ownership map

Before any parallel jcode run, fill the table in `docs/jcode-fanout.md`.

## 4. BMAD

If `_bmad/` scripts are missing beyond `custom/`, install BMAD skills for your environment (`npx skills add bmad-code-org/BMAD-METHOD --skill bmad` or your team process). Keep `_bmad/custom/` overrides from this kit.

## 5. Tests

```bash
npm install
# set PLAYWRIGHT_BASE_URL / webServer for your app in playwright.config.ts
npm test
```

Replace `tests/smoke.spec.ts` with a real smoke. Put feature parity under `tests/parity/<slug>/`.

## 6. Contracts

Read `docs/AGENT_CONTRACTS.md`. Align tokens, language, and « Jusqu'au bout » with your product.

## 7. Party bar

Tune `_bmad-output/party-mode/party-bar-must.md` to your domain (keep: concrete MUST on turn 1).

## Inverse

- Dropping Playwright: remove `playwright.config.ts`, `tests/`, related package scripts, `.agents/skills/playwright-cli`.
- Dropping jcode: remove `scripts/jcode-fanout/`, `docs/jcode-fanout.md` (keep parallel-builds rule for solo discipline).
- Dropping UI anti-slop skills: remove `.agents/skills/unslop`, `.agents/skills/avoid-ai-design`, and their entries in `skills-lock.json`.
