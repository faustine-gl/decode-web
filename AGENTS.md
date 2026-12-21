# Règles Decode Pro

Ce fichier est le même dans chaque dépôt. Il ne décrit pas le produit. L'état du dépôt est dans `DECODE_PRO.md` et `STATUS.md`.

La documentation et les textes visibles sont en français. Vouvoyer Faustine.

## Git

Faustine ne touche pas à git. L'agent commit, pousse, ouvre la pull request et la fusionne quand la vérification est verte.

Deux pull requests ouvertes au maximum. Pas de force-push sur la branche par défaut. Pas de secret dans le dépôt : variable d'environnement uniquement.

## Préprod

- Les nouvelles pull requests ciblent `preprod`, jamais `main` directement. L'agent les fusionne dans `preprod` quand la vérification est verte.
- Les tests se font sur la préprod : https://decode-vitrine-preprod.vercel.app (déployée automatiquement depuis `preprod`, avec ses propres variables d'environnement Preview).
- La promotion `preprod` -> `main` (pull request `preprod` vers `main`) ne se fait qu'après validation explicite de Faustine.

## Compte rendu

Ne remonter que les blocages et les décisions. Le reste est écrit dans la pull request.

Chaque compte rendu finit par **Prochaines étapes**. Elle dit qui fait quoi. S'il n'y a rien à faire : « aucune ».

## Lots

Un lot commence quand le précédent est fini.

Pas de code d'interface avant des maquettes validées.

Une idée nouvelle va dans `docs/parking.md`. On ne la code pas dans le lot en cours.

## Modèle et budget

Petite tâche : modèle léger.

Gros lot : modèle plus puissant.

Si le budget hebdomadaire est serré : pause, puis un compte rendu. On ne lance pas le lot suivant.

## Ce dépôt

`_bmad-output/planning/` et `tests/parity/` sont obsolètes. On les garde pour l'historique. On ne les suit pas. Le détail est dans `DECODE_PRO.md`.
