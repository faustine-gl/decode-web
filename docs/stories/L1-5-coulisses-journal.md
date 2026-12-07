# L1-5 — Afficher le journal en direct des coulisses

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L1-5-coulisses-journal partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-3  **Maquette :** maquettes L0-6

## Le geste
Pendant qu'elle réserve, la personne voit la ligne apparaître dans les coulisses.

## Critères de fin
- [ ] La réservation y apparaît en moins de 3 secondes
- [ ] L'annulation la retire

## Jusqu'au bout
1. **Geste et inverse** — ouvrir les coulisses / les fermer. Fermer ramène à la page d'avant, sans effacer la réservation.
2. **Icône** — pas d'icône, pas d'emoji. Le voile est un cadre, pas un pictogramme.
3. **Couleur** — fond sombre et `var(--font-mono)` (JetBrains Mono), jetons de L1-0. Aucun hex dans le composant. Le dessin final attend le passage Figma de Claude : on ne fige pas une autre palette ici.
4. **Hover et états** — ouvrir et fermer. Journal vide : une ligne le dit. Supabase en pause : message de pause, pas une liste inventée. Erreur : message, la réservation déjà écrite ne change pas.
5. **Test** — Playwright : réserver, la ligne (titre, heure, `confirmee`) apparaît en moins de 3 secondes, sans nom ni e-mail ; annuler, la ligne sort ; fermer le voile ramène à la page d'avant.

## Hors de cette story
Pas de coulisses des autres scénarios. On ne code pas cette story avant le passage Figma de Claude sur le voile.
