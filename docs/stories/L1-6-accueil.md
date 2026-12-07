# L1-6 — Accueil, hero A

<!-- Une branche story/L1-6-accueil partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-0, L1-1  **Maquette :** https://www.figma.com/design/huP4VpVw12HC7HiQxF2CYP — « Hero – Piste A · desktop · Retenu » (`24:207`) et mobile (`24:275`)

## Le geste
On ouvre l'accueil, on va à la salle, on revient.

## Critères de fin
- [ ] Ordinateur et téléphone montrent le hero A, pas une autre piste
- [ ] Textes exacts : marque « LIGNE », surtitre « CLUB DE COURSE EN SALLE », titre « On court ici. »
- [ ] Ordinateur : « Des séances de 30 à 45 minutes, dans une salle pensée pour courir. Essayez une paire pendant le cours, ou gardez les vôtres. »
- [ ] Téléphone : « Des séances de 30 à 45 minutes. Une paire à l’essai, si vous voulez. »
- [ ] Bouton principal « Réserver une séance ». Bouton fantôme, ordinateur : « Voir le planning ».
- [ ] Navigation : Planning, Formules, Boutique, La salle, Se connecter
- [ ] La photo porte « Image générée – fictive »
- [ ] « La salle » ouvre la page salle. « Réserver une séance » et « Voir le planning » y mènent aussi, tant que le planning (L1-3) n'existe pas. Pas de 404.

## Jusqu'au bout
1. **Geste et inverse** — ouvrir l'accueil, aller à « La salle » / revenir à l'accueil. Le titre « On court ici. » est de nouveau là.
2. **Icône** — pas d'icône, pas d'emoji. Boutons texte. La marque est le mot « LIGNE ».
3. **Couleur** — `var(--cobalt)` pour « Réserver une séance », `var(--cobalt-hover)` au survol, `var(--ink)` pour le titre, `var(--paper)` pour le fond, `var(--font-titre)` pour le titre. Jetons de L1-0. Aucun hex dans le composant.
4. **Hover et états** — survol du bouton principal : `--cobalt-hover`. Le bouton fantôme a un fond transparent et un texte `--ink`. Photo absente : le fond `--paper` reste, les textes et « Image générée – fictive » restent. Pas de second hero.
5. **Test** — Playwright, ordinateur et téléphone : l'accueil montre « On court ici. » ; « La salle » ouvre la salle ; le retour montre encore « On court ici. »

## Hors de cette story
Pas de Planning, Formules, Boutique comme pages. Pas de réservation écrite. Pas de palette finale.
