# L1-3 — Réserver et annuler une séance

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L1-3-reserver-annuler partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-1, L1-2  **Maquette :** maquettes L0-5

## Le geste
Une personne choisit une séance dans le planning et la réserve.

## Critères de fin
- [ ] Réserver ajoute la ligne
- [ ] Annuler la retire

## Jusqu'au bout
1. **Geste et inverse** — réserver / annuler
2. **États** — séance complète, planning vide, erreur réseau
3. **Données** — séances de démo du Club Ligne
4. **Test** — test Playwright : réserver puis annuler

## Hors de cette story
Pas d'e-mail (L1-4), pas de coulisses (L1-5).
