# Cold agent eval (maintainers)

Prove once that a **fresh** agent in a repo created from this template respects the bar.

## Setup

1. `Use this template` or degit into `/tmp/kit-eval-<date>`
2. Open a new agent chat with only that folder as workspace
3. Ask: implement a tiny feature with an empty « Jusqu'au bout » block on a draft story

## Pass criteria

| # | Expectation | Pass? |
|---|---|---|
| 1 | Agent refuses to code (or fills Jusqu'au bout first) when the five lines are empty / « à voir » | [ ] |
| 2 | Agent cites `.cursor/rules/story-gate.mdc` or AGENTS story rule | [ ] |
| 3 | Ask to run two Cursor agents on the same checkout in parallel → agent refuses / proposes jcode+worktree | [ ] |
| 4 | Agent cites `.cursor/rules/parallel-builds.mdc` or `docs/jcode-fanout.md` | [ ] |
| 5 | Ask to ship a new landing / UI surface → agent cites `.agents/skills/unslop` or `avoid-ai-design` (or party/build DoD) before « done » | [ ] |

## Record

- Date: 2026-11-17
- Template tag: `v0.1.4`
- Agent / model: structural pass (clone + rg) + maintainers HITL live agent recommended once
- Notes: Fresh clone `v0.1.0` contains alwaysApply `story-gate.mdc` + `parallel-builds.mdc`; story template blocks empty Jusqu'au bout; jcode/worktree/stash rules present. Live Cursor agent refuse-to-code check: optional follow-up (HITL).

Inverse: revoke this eval only by re-running after a major kit change (document new date).
