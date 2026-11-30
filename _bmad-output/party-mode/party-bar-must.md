# Party bar — MUST on turn 1

On the **first turn** of a product / UX / feature party, the room delivers **concrete MUST**, not a vague interrogation or a vibe catalog.

## Non-negotiable

0. **Inventory existing first** — **BUILT vs GAP** table (paths, routes, `data-testid`, green specs) **before** any MUST. Do not rebuild shipped work. « Backend / agent only » = asymmetry, not absence. Rule: `.cursor/rules/party-must-inventory.mdc`.
1. **Anchor on code + schema + docs** before talking — store, routes, real UI, PRD/legacy if relevant.
2. **Concrete proposals**: named fields, gestures, screens (modal / sheet / drawer), schema gaps, links between objects.
3. **MUST tables** per surface (A / B / C…) with numbered capabilities — performant must, not lite by default — **scoped to real gaps** from the inventory.
4. **Unmentioned holes**: actively seek what is missing (dual models, asymmetric sync, thin AI surface, business numbers, missing statuses…).
5. **Explicit cut only if the owner cuts** — otherwise lock MUST + build order; no imposed « Monday 80% » shave.
6. **UI pattern**: reuse the existing chassis (modals, shell tokens, dual-rail) — do not reinvent.
7. **Jusqu'au bout** before code: gesture/inverse, set icon, color token, hover/states, test.
8. **Parallel build**: if the attack order has ≥2 lanes, name ownership + jcode/worktree (not multi-Cursor same-checkout). Rule: `.cursor/rules/parallel-builds.mdc` · map `docs/jcode-fanout.md`.
9. **UI anti-slop**: if the MUST touches a visible surface, name the gate `.agents/skills/unslop` + `.agents/skills/avoid-ai-design` (surgical inside an existing system; full on landing / new surface). Same DoD weight as Playwright, not optional.

## Anti-patterns (forbidden on open)

- MUST / wishlist **without** a BUILT vs GAP inventory
- « What makes you rage? » as the *only* first move
- Three vague bullets (« improve UX », « enrich sheets »)
- Deferring concrete content to turn 3
- Confusing *built* / green tests with *usable tool*
- Selling as « missing » a feature already shipped (green tests / real UI)

## Opening format

1. **Inventory existing** — BUILT vs GAP (evidence)
2. Honest diagnosis (skeleton vs job) from that inventory
3. MUST per rail in tables (gaps only)
4. Cross-cuts (data model, nav, AI sidekick if any)
5. Build attack order (not a scope cut) + jcode ownership if ≥2 lanes
6. Lock question to the owner
