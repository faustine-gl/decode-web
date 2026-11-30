# Testing contract

## Layers

| Layer | When | Where |
|---|---|---|
| Unit | Pure logic, parsers, authz helpers | next to source (`*.test.ts`) or project runner |
| Playwright | User gesture + inverse | `tests/` and `tests/parity/<slug>/` |

A feature with logic **and** a UI path needs both. An API-only change needs unit + API/request tests.

## Parity layout

```
tests/parity/<epic-or-story-slug>/
  feature-gesture.spec.ts
```

Do not overwrite another open lane's spec directory.

## Gesture + inverse

Every behavioral story names the test that covers:

1. The gesture (create, apply, send…)
2. The inverse (cancel, delete→restore, reset filter…)

## Commands

```bash
npm test                 # Playwright
npm run test:smoke       # smoke only (CI delivery gate)
npm run test:ui          # UI mode
```

Set `PLAYWRIGHT_BASE_URL` for your app. Configure `webServer` in `playwright.config.ts` when the app can boot locally.

## CI budget (S3)

Workflow `.github/workflows/ci.yml`:

| Trigger | Job | What runs |
|---|---|---|
| `push` `main` / `pull_request` | Smoke | `tests/smoke.spec.ts` |
| `schedule` Monday 04:00 UTC | Full | all Playwright tests |
| `workflow_dispatch` | Smoke or Full | manual |

Keep delivery CI cheap; run the heavy suite weekly or on demand. Optional repo variable `PLAYWRIGHT_BASE_URL` when the app is wired.
