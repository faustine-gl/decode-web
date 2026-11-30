# Méthode Decode (ce projet)

Ce repo suit le Decode Project Kit. Les agents exécutent dans cet ordre mental :

1. **Inventaire** (party / feature) : BUILT vs GAP avant tout MUST.
2. **Jusqu'au bout** : cinq lignes remplies avant code (`.cursor/rules/story-gate.mdc`).
3. **Build** : lane solo Cursor OK ; ≥2 lanes → **jcode** + worktree + ownership (`docs/jcode-fanout.md`).
4. **UI** : tokens du produit d'abord. Anti-slop obligatoire sur surface nouvelle ou landing : skills `.agents/skills/unslop` et `.agents/skills/avoid-ai-design` (mode chirurgical si design system déjà en place).
5. **Preuve** : unitaires + Playwright (`docs/TESTING.md`). Geste et inverse couverts.
6. **Collab Decode Work** (optionnel) : MCP vers `https://decode-work.fr` — voir `docs/DECODE_WORK_MCP.md` et `.cursor/mcp.json.example`.

Overrides BMAD : `_bmad/custom/*` (party bar, build, agents). Ne pas contourner jcode, story gate, tests, ou anti-slop « en passant ».
