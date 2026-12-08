# Photos Club Ligne v2, passe 2 (8 déc. 2026)

DA de référence : `hero-accueil.jpg` (inchangée). Toutes les photos reprennent béton brut, bardage bois, lumière brumeuse, couleurs désaturées et grain, sans beige, texte, logo ni visage en gros plan. Chaque hero montre désormais une pièce différente du club, et aucune ne reprend la salle de tapis de l'accueil.
Les photos sont générées en 1280×720, puis agrandies en 1920×1080 (JPEG de 190 à 270 Ko). Les chaussures sont détourées en WebP transparent, à poser sur fond sombre.
Les versions précédentes sont dans `_old/`. Planches de contrôle : `_work/planche.jpg` (photos) et `_work/shoes-dark.jpg` (chaussures).

## Photos
| Fichier | Page | Emplacement | Pièce montrée |
|---|---|---|---|
| hero-accueil.jpg | 01 Accueil | Hero (référence) | Salle de tapis (réutilisée) |
| hero-planning.jpg | 03 Planning | Hero | Studio de cours collectifs, parquet et miroirs |
| hero-reservation-course.jpg | 04 Réservation course | Hero « Choisissez votre tapis » | Piste de sprint en gazon synthétique sombre, traîneau, haies |
| hero-reservation-place.jpg | 05 Réservation place | Hero | Zone fonctionnelle, mur d'anneaux et de cordes sous verrière |
| photo-seance-hybride.jpg | 05 Réservation place (et 03 Planning si besoin) | Photo de la séance hybride | Cours hybride en action dans le studio parquet |
| hero-accueil-membre.jpg | 08 Accueil membre | Hero | Comptoir d'accueil en béton et lounge |
| hero-formules.jpg | 10 Formules | Hero | Zone de musculation, racks et haltères |
| photo-paire-ambiance.jpg | 10 Formules | Bloc « Essayer une paire » | Vestiaires et douches, paire Cadence rose-acide sur un banc (passe 4) |
| hero-boutique.jpg | 11 Boutique | Hero | Coin boutique, mur de niches flashy, Virage vert-rose sur le socle (passe 4) |
| rase-ambiance.jpg | 12 Fiche chaussure | Vignette ambiance | Rase fluo portée sur tapis (passe 4) |
| photo-studio-velo.jpg | Réserve (aucune page pour l'instant) | Hero ou bandeau possible | Studio vélo dans la pénombre, néons bleus et violets |
| photo-recuperation.jpg | Réserve (La salle ou une page cours) | Hero ou bandeau possible | Coin récupération et étirements |

## Chaussures (passe 3 : 4 coloris par modèle, 8 pour la Rase)
Le modèle est strictement identique d'un coloris à l'autre : les variantes sont recolorées à partir du même fichier détouré (même silhouette, même angle, même détourage, même taille). Les fichiers sont nommés `{modele}-{couleur}.webp`, avec la couleur de la tige d'abord, puis celle de l'accent ou de la semelle. Grille de contrôle : `_work/shoes-dark.jpg`, avec une ligne par modèle et une colonne par coloris.

| Modèle | Page et emplacement | Coloris (fichiers) |
|---|---|---|
| Cadence : amorti maximal, semelle épaisse | 11 Boutique (carte), 13 Panier (vignette) | cadence-rose-acide (d'origine), cadence-vert-cyan, cadence-bleu-rose, cadence-violet-orange |
| Relance : course basse et fine | 11 Boutique (carte) | relance-jaune-violet (d'origine), relance-vert-magenta, relance-cyan-orange, relance-rose-vert |
| Appui : cross-training, sangle scratch | 11 Boutique (carte) | appui-orange-bleu (d'origine), appui-jaune-violet, appui-vert-rose, appui-rose-vert |
| Virage : hybride à crampons, cage contrastée | 11 Boutique (carte) | virage-vert-rose (d'origine), virage-violet-vert, virage-rose-bleu, virage-orange-violet |
| Socle : musculation à semelle plate | 11 Boutique (carte) | socle-violet-orange (d'origine), socle-magenta-jaune, socle-jaune-turquoise, socle-bleu-rose |
| Rase : modèle phare | 11 Boutique (carte), 12 Fiche chaussure (sélecteur de coloris), 13 Panier | rase-cobalt, rase-braise, rase-menthe, rase-nuit (validés), rase-fluo, rase-rose, rase-orange, rase-violet (flashy, anciennement rase-flash-*) |
| Rase, vues annexes | 12 Fiche chaussure | rase-cobalt-34.webp (trois quarts), rase-cobalt-detail.jpg (talon), en cobalt uniquement |

Contrôle d'angle de la Rase : les 8 coloris sont au même profil. Leurs silhouettes se superposent à 99,4 % ou plus avec celle du cobalt.
Anciennes versions : `_old/chaussure-*-passe2.webp`, `_old/rase-flash-*.webp`, et la passe 1 dans `_old/chaussure-*.webp`.

Passe 4 : plus aucune Rase cobalt sur les photos de salle. Les anciennes versions sont dans `_old/*-passe2-cobalt.jpg`, et les nouvelles sont aussi copiées dans `claude-design-correctifs-2026-12-08/lot4/`.
