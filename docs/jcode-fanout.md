# jcode fan-out — ownership map

Fill this table **before** launching parallel lanes. Empty table = do not fan out.

Party / MUST work that splits into ≥2 lanes **must** use this map + `.cursor/rules/parallel-builds.mdc` (never N Cursor agents on the same checkout). Inventory existing (BUILT vs GAP) before inventing lanes — see `.cursor/rules/party-must-inventory.mdc`.

## Hard rules

See `.cursor/rules/parallel-builds.mdc`.

- One lane = one ownership path set
- Default: one git worktree per lane
- Pool ≤ 3
- Hot-spots from `HOTSPOTS=` in the rule — sequential only
- Merge gate: diff outside ownership = refuse

## Ownership table

| Epic / story | Allowed paths | Forbidden paths | Worktree |
|---|---|---|---|
| _(example)_ KIT-docs | `docs/**` | `apps/**`, `.cursor/rules/**` | `../wt-kit-docs` |
| | | | |

## Lane checklist

1. Row exists in the table above
2. Prompt under `scripts/jcode-fanout/prompts/` cites allowed + forbidden paths
3. `jcode run -C <worktree> …` (or documented same-checkout exception)
4. Specs land in `tests/parity/<slug>/` only for that lane
