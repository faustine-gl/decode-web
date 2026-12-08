# Revue de cohérence Labo / Clair (8 décembre)

Base : rendus de `png/` (faits **avant** corrections) et code des 16 pages. Les corrections n'ont pas été rendues : à vérifier sur de nouveaux PNG.

**25 problèmes trouvés, 16 corrigés, 9 restants.**

## 1. Problèmes trouvés

1. L'accueil annonce mardi 8 à 18:30, la réservation (04, 16) affichait jeudi 10.
2. Paire à l'essai : « Non » à la réservation, puis « Oui » en 06, 08 et 09.
3. L'espace salle (15) contredisait le planning (séances, heures, coachs).
4. Pied de page en #111, différent du sombre Labo.
5. En-tête plus bas connecté (75 px) que déconnecté (85 px) : la page sautait.
6. Marge droite de l'en-tête à 48 px au lieu de 56.
7. Photos de chaussures sur fond crème (beige refusé).
8. Ligne de séance en trois variantes (accueil, planning, membre).
9. Planning : titre et filtres codés à part, marge haute différente.
10. Titres de page en 40, 48, 52 et 72 px ; point final absent en 15.
11. Accueil : style du récapitulatif dupliqué.
12. Formules : carte « paire à l'essai » sans coins arrondis.
13. Mobile : liens de navigation petits à toucher.
14. Voile : « Fermer le voile » recouvrait « Mes séances » et l'avatar.
15. 06 promettait un rappel « la veille », le voile « avant le cours ».
16. Mobile 04 : « niveau 2 » coupé sur deux lignes.
17. à 25. Voir « Restants ».

## 2. Corrigés (1 à 16)

- **Données** : la réservation de Léa est désormais mardi 8 à 18:30, tapis 07 (04, 06, 08, 09, 11 à 16). Sans paire à la réservation ; la location commandée ensuite en boutique apparaît en 15 (paire 40, 9 inscrits sur 12). Le tableau de 15 suit le planning.
- **Les deux thèmes** : pied de page #0C0F13 partout, en-tête de même hauteur et marges de 56 px.
- **Composants** : variante `.dense` de la ligne de séance (planning, membre) dans `ligne.css` ; l'accueil et la salle gardent la grande version. Filtres, titres, récapitulatif et carte alignés.
- **Beige** : filtre CSS sur les photos de chaussures. Il atténue aussi la languette bleue du modèle blanc.
- **Mobile et voile** : liens plus hauts, « niveau 2 » insécable, bouton de fermeture descendu sous l'en-tête (desktop).

## 3. Restants

| # | Problème | Recommandation |
|---|---|---|
| 17 | Depuis le compte de Léa, Planning, Formules et La salle réaffichent « Se connecter ». | Au développement, un seul en-tête qui suit la session. |
| 18 | Tous les « Réserver » de course ouvrent Tempo 45 d'aujourd'hui, les autres Hybride 40 de vendredi ; le tapis choisi à l'accueil n'est pas repris ; « Déplacer » et la confirmation aussi sont figés. | Limite des maquettes sans JavaScript. Passer la séance et le tapis dans l'adresse au développement. |
| 19 | Un visiteur qui réserve arrive directement connecté. | Intercaler la connexion (compte démo), puis revenir à la séance. |
| 20 | La pastille des coulisses masque du contenu (plan, pointures, boutons), surtout sur mobile. | Libellé court « Coulisses » sur mobile, partout identique. |
| 21 | Seule la pastille de 04 ouvre un voile ; ailleurs elle ne fait rien. | Dessiner les autres voiles plus tard, ou masquer la pastille là où il n'y a rien à montrer (contraire à la règle actuelle). |
| 22 | En-tête mobile sur deux lignes. | Le garder : tout reste visible, sans menu caché. |
| 23 | « Panier » n'apparaît que dans la boutique. | L'afficher partout dès qu'il contient un article. |
| 24 | 05 propose Hybride 40 de vendredi, déjà dans « Mes séances » (08). | Prévoir un état « Déjà réservée ». |
| 25 | Petits écarts : interlettrage des libellés mono (.12 à .16em), arrondis des tuiles de choix (6, 8, 10 px), 06 centrée alors que 14 est en deux colonnes. | À fixer dans les jetons au développement. |

## Vérifié, rien à changer

- Bleu #3D48FF et survol #2C36D9 communs via variables.
- Polices Barlow, Barlow Condensed, JetBrains Mono.
- Coachs : Inès, Rafik, Maëlle uniquement. Aucun prix.
- La pastille de 04 ouvre 16.
- Contrastes calculés : texte discret environ 6:1 sur sombre, 5:1 sur clair ; blanc sur bleu environ 6:1. Le contour du bouton inactif est très léger, son libellé reste lisible.
- « Réserver » : texte clair sur sombre, bleu sur blanc. Écart voulu (le bleu seul manque de contraste sur fond sombre).
