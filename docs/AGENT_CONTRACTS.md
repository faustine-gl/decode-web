# Agent contracts (project)

Portable rules for agents working in a repo created from Decode Project Kit. Adapt to your product; keep the discipline.

## Language

- Default conversation language with the owner: **French** (change if the project is otherwise).
- Product microcopy stays in the language already used by the product.

## Jusqu'au bout

No feature ships until the five lines are filled (see `.cursor/rules/story-gate.mdc`).

## Tests

- Behavior change ⇒ tests that pass before « done ».
- Logic ⇒ unit tests with the repo runner.
- User journey ⇒ Playwright. Both layers when both apply.
- Cover the **gesture and the inverse**.
- Docs-only / rename-without-behavior ⇒ no new test required.

## UI

- Read existing tokens/CSS for the surface before writing UI. Extend tokens — no hard-coded colors, radii, or fonts when the system already defines them.
- Full width by default on large screens for list / drive / table pages — no artificial max-width. Dialogs, menus, chats stay intentionally narrow.
- Empty, loading, error, disabled states on every touched screen. Labels on fields; accessible names on buttons; visible keyboard focus.
- Stable `data-testid` on controls Playwright must reach.
- No emoji as chrome icons — use the project's icon set.
- Anti-slop: use `.agents/skills/unslop` and `.agents/skills/avoid-ai-design` when reviewing or rewriting UI that looks AI-generated. Do not invent a second visual system inside an existing product.

## Parallel work

- See `.cursor/rules/parallel-builds.mdc`.
- jcode + worktree + written ownership — never stash-as-protocol.

## Party mode

- First turn: concrete MUST (fields, gestures, screens, schema gaps, numbered tables) — not vague Q&A.
- Bar: `_bmad-output/party-mode/party-bar-must.md`.

## Secrets

- Never commit credentials, tokens, or private URLs with secrets.
- Document env var **names** only in `.env.example` / AGENTS.md.
