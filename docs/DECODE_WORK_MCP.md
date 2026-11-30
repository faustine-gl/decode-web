# Decode Work MCP (from this project)

Connect Cursor on this repo to the Decode Work collaboration OS. Machine path only: MCP `decode-work`, not Yamada UI.

## Default target

| Setting | Value |
|---|---|
| Host | `https://decode-work.fr` |
| Token | `DECODE_MCP_TOKEN` (member PAT from Settings → Clés MCP) |
| Write | `DECODE_WORK_WRITE=0` by default (read / soft tools only) |

Copy `.cursor/mcp.json.example` → `.cursor/mcp.json`, replace `/ABSOLUTE/PATH/to/decode-work-mcp/run.mjs` with the real path to the public package [D-Code-Mrc/decode-work-mcp](https://github.com/D-Code-Mrc/decode-work-mcp) (or a local clone), then restart the MCP server in Cursor.

## Write window

Set `DECODE_WORK_WRITE=1` only for a short pack C/D write window (owner/admin PAT with write). Write, verify, set back to `0`.

## Smoke

After restart: call `work_health`. If KO, check URL, PAT, and that the `run.mjs` path exists.

Full packs and tool list: maintainers keep the canonical runbook in the decode-work monorepo (`docs/decode-mcp-cursor.md`).
