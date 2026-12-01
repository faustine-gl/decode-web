# L1-5 — Afficher le journal en direct des coulisses

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L1-5-coulisses-journal partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-3  **Maquette :** maquettes L0-6

## Le geste
Pendant qu'elle réserve, la personne voit la ligne apparaître dans les coulisses.

## Critères de fin
- [ ] La réservation y apparaît en moins de 3 secondes
- [ ] L'annulation la retire

## Jusqu'au bout
1. **Geste et inverse** — ouvrir / fermer les coulisses
2. **États** — journal vide, Supabase en pause
3. **Données** — la vraie ligne Supabase, sans donnée personnelle affichée en clair
4. **Test** — test Playwright : réserver, voir la ligne, annuler

## Hors de cette story
Pas de coulisses des autres scénarios.
