# L1-3 — Réserver et annuler une séance

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L1-3-reserver-annuler partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-2, L1-7  **Maquette :** page salle, bouton « Réserver »

## Le geste
Une personne choisit une séance dans le planning et la réserve.

## Critères de fin
- [ ] Réserver ajoute la ligne
- [ ] Annuler la retire

## Jusqu'au bout
1. **Geste et inverse** — « Réserver » ajoute la ligne `reservations` à `confirmee` / « Annuler » la passe à `annulee` et la place revient
2. **Icône** — pas d'icône. Boutons texte « Réserver » et « Annuler ». Pas d'emoji.
3. **Couleur** — `var(--action)`, `var(--action-hover)`, `var(--muted)` quand le bouton est inactif. Jetons de L1-0. Aucun hex dans le composant.
4. **Hover et états** — survol : `--action-hover`. Séance complète (0 place) : bouton inactif, texte `--muted`. Planning vide : « Aucune séance ouverte. » Erreur réseau : message, rien n'est écrit.
5. **Test** — Playwright : réserver la séance Tempo 45, la ligne existe, annuler, la ligne n'est plus `confirmee`. La séance à 0 place ne s'écrit pas.

## Hors de cette story
Pas d'e-mail (L1-4), pas de coulisses (L1-5).
