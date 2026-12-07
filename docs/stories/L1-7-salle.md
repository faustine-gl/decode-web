# L1-7 — Page salle

<!-- Une branche story/L1-7-salle partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-0, L1-6  **Maquette :** https://www.figma.com/design/huP4VpVw12HC7HiQxF2CYP — « Salle – Mix 1+3 · desktop · Retenu » (`31:303`) et mobile (`31:376`)

## Le geste
On lit la liste des séances, puis on revient à l'accueil.

## Critères de fin
- [ ] Photo immersive, marquée « Image générée – fictive »
- [ ] Intro : « PROCHAINES SÉANCES », « Choisissez votre séance. »
- [ ] Chaque ligne : heure en grand, titre, coach, durée, niveau, places restantes, bouton « Réserver »
- [ ] Données de démo, celles du cadre retenu : AUJ. 18:30 Tempo 45, Coach Inès, 45 min, niveau 2, 4 places ; AUJ. 20:00 Fractionné court, Coach Malik, 40 min, niveau 3, 2 places ; DEM. 07:30 Footing en salle, Coach Inès, 30 min, niveau 1, 9 places ; DEM. 12:30 Tempo 45, Coach Sacha, 45 min, niveau 2, 6 places
- [ ] Lien « Voir tout le planning → ». Tant que L1-3 n'existe pas, il reste sur cette page.
- [ ] Pied : « Club de course en salle · fictif »
- [ ] `coach`, `duree_min` et `niveau` sont des champs de `seances` (`docs/architecture.md`)

## Jusqu'au bout
1. **Geste et inverse** — ouvrir la salle depuis l'accueil / revenir à l'accueil. « Réserver » est visible. Ce clic n'écrit pas de ligne : l'écriture est L1-3.
2. **Icône** — pas d'icône, pas d'emoji. Bouton texte « Réserver ».
3. **Couleur** — `var(--cobalt)` et `var(--cobalt-hover)` pour « Réserver », `var(--ink)` pour l'heure, `var(--muted)` pour le bouton inactif, `var(--paper)` et `var(--card)` pour les cartes. Jetons de L1-0. Aucun hex dans le composant. Pas de second bleu.
4. **Hover et états** — survol de « Réserver » : `--cobalt-hover`. 0 place : bouton inactif, texte `--muted`. Liste vide : « Aucune séance ouverte. » Supabase en pause : message de pause, pas une liste inventée.
5. **Test** — Playwright : la page montre « Choisissez votre séance. », « AUJ. 18:30 », « Coach Inès », « niveau 2 », « 4 places » et « Réserver ». Une séance à 0 place a le bouton inactif. Cliquer « Réserver » n'ajoute pas de ligne `reservations`. Revenir à l'accueil montre « On court ici. »

## Hors de cette story
L'écriture et l'annulation d'une réservation (L1-3). Le planning complet.
