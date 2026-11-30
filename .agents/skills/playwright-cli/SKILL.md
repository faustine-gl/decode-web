---
name: playwright-cli
description: Automate browser interactions and work with Playwright tests in this repo.
allowed-tools: Bash(playwright-cli:*) Bash(npx playwright:*) Bash(npx --no-install playwright:*)
---

# Browser automation with Playwright

## Repo conventions

- Config: `playwright.config.ts` at repo root
- Specs: `tests/` and `tests/parity/<slug>/`
- Base URL: `PLAYWRIGHT_BASE_URL` env (see config) — **never hard-code a product host in this skill**

## Quick start

```bash
npx playwright test
npx playwright test tests/smoke.spec.ts --project=chromium
npx playwright test --ui
```

## CLI explore (optional)

If `playwright-cli` is installed:

```bash
playwright-cli open "$PLAYWRIGHT_BASE_URL"
playwright-cli snapshot
playwright-cli close
```

Prefer committed Playwright specs for regression; use CLI for exploration.
