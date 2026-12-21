# L1-6 — Accueil, hero A

<!-- Une branche story/L1-6-accueil partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-0, L1-1  **Maquette :** accueil validé le 11 décembre 2026, thème Labo, ordinateur 1440 et téléphone 390. Le hero A « On court ici. » ne fait plus foi.

## Le geste
On ouvre l'accueil, on va à la salle, on revient.

## Critères de fin
- [ ] Titre « Courez. Poussez. Tenez. », chiffre « 12 tapis face aux fenêtres », ligne « 3 façons de s’entraîner, 3 coachs, 30 à 45 min »
- [ ] Concept « Une séance, trois temps. », plan des 12 tapis, quatre paires, Course / Hybride / Renfo, trois coachs, trois formules, « Votre premier départ ? »
- [ ] Pas de bloc « Prochain départ » ni de « 18:30 » sur l’accueil
- [ ] Pas d’étiquette « Image générée »
- [ ] Navigation : Planning, Formules, Boutique, La salle, Se connecter, « Réserver une séance »

## Jusqu'au bout
1. **Geste et inverse** — ouvrir l'accueil, aller à « La salle » / revenir à l'accueil. Le titre « Courez. Poussez. Tenez. » est de nouveau là.
2. **Icône** — le monogramme est un A fin traversé d’une ligne d’arrivée. Pas d’emoji. La marque est le mot « allure ».
3. **Couleur** — `var(--accent)` pour « Réserver une séance », `var(--accent-hover)` au survol, `var(--text)` pour le titre, `var(--bg)` pour le fond, `var(--font-titre)` pour le titre. Aucun hex dans le composant.
4. **Hover et états** — survol du bouton principal : `--accent-hover`. Le bouton « Découvrir le concept » a un fond transparent. Une zone du plan choisie change de filet. Photo absente : le fond `--bg` reste.
5. **Test** — Playwright, 1440, 1280 et 390 : les sections de l'accueil sont là, rien ne passe sous la barre, « La salle » ouvre la salle.

## Hors de cette story
Pas de Planning, Formules, Boutique comme pages. Pas de réservation écrite. Pas de palette finale.
