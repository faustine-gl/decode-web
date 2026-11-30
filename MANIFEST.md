# Decode Project Kit — MANIFEST

**version:** `0.1.4`  
**source:** edited only in `decode-work/_templates/decode-project-kit/`  
**distribution:** `https://github.com/D-Code-Mrc/decode-project-template`

Do not edit the GitHub repo content by hand. Change the source in decode-work, bump this version, then publish.

## Profiles (consume)

| Flag | Includes |
|---|---|
| `kernel` | AGENTS, Cursor rules (story-gate, parallel-builds, party-must-inventory), BMAD custom, party MUST, AGENT_CONTRACTS, `.agents/skills/unslop` + `avoid-ai-design`, `skills-lock.json` |
| `+playwright` | playwright.config, tests/, TESTING.md, `.agents/skills/dev` + `playwright-cli` |
| `+jcode` | scripts/jcode-fanout/, docs/jcode-fanout.md |

This published tree ships **all three**. Drop folders you do not need after `Use this template`.

## generated vs edit-me

| Path | Kind | Notes |
|---|---|---|
| `AGENTS.md` | edit-me | Fill `{{APP_DIR}}`, `{{DEV_URL}}`, auth notes (no secrets) |
| `.cursor/rules/story-gate.mdc` | generated | Keep unless you fork the gate |
| `.cursor/rules/parallel-builds.mdc` | edit-me | Fill `HOTSPOTS=` for your app |
| `.cursor/rules/party-must-inventory.mdc` | generated | Inventory BUILT vs GAP before MUST |
| `docs/AGENT_CONTRACTS.md` | edit-me | Align language/tokens to your product |
| `docs/METHODE.md` | generated | Order of operations (inventory → gate → jcode → anti-slop → tests → MCP) |
| `docs/DECODE_WORK_MCP.md` | edit-me | Path to decode-work-mcp `run.mjs` |
| `docs/TESTING.md` | generated | Convention — keep |
| `docs/jcode-fanout.md` | edit-me | Fill ownership table before fan-out |
| `docs/COLD-AGENT-EVAL.md` | generated | Checklist for maintainers |
| `.cursor/mcp.json.example` | edit-me | Absolute path; keep `DECODE_WORK_WRITE=0` |
| `README-BOOTSTRAP.md` | generated | First 15 minutes |
| `README.md` | generated | Consume + source link |
| `_bmad/custom/*` | edit-me | Team overrides OK |
| `_bmad-output/party-mode/party-bar-must.md` | edit-me | Product-specific MUST bar |
| `playwright.config.ts` | edit-me | `baseURL` / `webServer` |
| `tests/smoke.spec.ts` | edit-me | Replace placeholder |
| `.github/workflows/ci.yml` | generated | S3: smoke on push/PR, full weekly + dispatch |
| `scripts/jcode-fanout/*` | edit-me | Prompts + ownership |
| `LICENSE` | generated | MIT |
| `MANIFEST.md` | edit-me | **Bump version before every publish** |
| `.gitignore` | edit-me | Extend for your stack |
| `.agents/skills/unslop/**` | generated | heydamir/unslop (vendored; update via `npx skills`) |
| `.agents/skills/avoid-ai-design/**` | generated | funboy322/avoid-ai-design (vendored; update via `npx skills`) |
| `skills-lock.json` | generated | Provenance + hashes for installed skills |

## Changelog

### 0.1.4

- UI anti-slop skills: `heydamir/unslop` + `funboy322/avoid-ai-design` under `.agents/skills/`, locked in `skills-lock.json`.
- BMAD process: party bar #9, party-mode / build / PM / Amelia facts, story Test line, `docs/METHODE.md`.
- Kit framing: `PROJECT_KIND` / Projet in AGENTS; `.cursor/mcp.json.example` + `docs/DECODE_WORK_MCP.md`.
- AGENTS / AGENT_CONTRACTS / bootstrap / COLD-AGENT-EVAL updated.

### 0.1.3

- CI S3: `.github/workflows/ci.yml` — smoke on push/PR, full suite weekly (`schedule`) + `workflow_dispatch`.
- `npm run test:smoke` + TESTING.md budget notes.

### 0.1.2

- Party MUST: inventaire existant (BUILT vs GAP) obligatoire avant tableaux MUST — `party-must-inventory.mdc` + barre + `bmad-party-mode.toml`.
- jcode rappelé dans AGENTS + party bar (ownership / worktree / HOTSPOTS).

### 0.1.1

- Cold-agent eval record (structural pass on `v0.1.0` clone).

### 0.1.0

- Initial dual-home kit: kernel + BMAD + Playwright stub + jcode skeleton.
