# jcode fan-out (kit skeleton)

## One-time auth

In an **interactive** terminal (not a sandbox):

```bash
jcode login --provider cursor
# or: jcode login --provider claude
```

## Before launch

1. Fill `docs/jcode-fanout.md` ownership table
2. Copy `prompts/lane-example.txt` → `prompts/lane-<slug>.txt` and hard-code allowed/forbidden paths
3. Create a worktree per lane
4. Keep `JCODE_MAX_WORKERS≤3`

## Example launch

```bash
export JCODE_MAX_WORKERS=3
export JCODE_PROVIDER=cursor
python3 -u scripts/jcode-fanout/launch-example.py
```

Logs: `scripts/jcode-fanout/logs/`

## Anti-patterns

- N Cursor agents on the same checkout
- `git stash` as concurrency protocol
- Verbal ownership without paths in the table
