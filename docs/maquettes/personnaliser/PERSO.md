# Lot 5 : personnalisation de la Rase menthe (fiche produit uniquement)

Le bloc « Personnaliser » montre un aperçu en direct. On peut choisir les lacets (4 couleurs), la semelle intercalaire (4 couleurs) et des initiales brodées sur le talon (option à 15 €).
**La base est la Rase menthe.** L'ancienne version cobalt est archivée dans `_old-cobalt/`.

## Fichiers
- `rase-base.png` : la Rase menthe complète et détourée (975×468, PNG transparent), avec lacets blancs, semelle blanche et talon corail. Chaque calque recouvre entièrement sa zone, donc pas besoin d'une base « sans lacets ».
- `rase-lacets-{blanc|noir|jaune-fluo|rose-neon}.png` : le calque des lacets seuls, de même taille (975×468) et aligné au pixel sur la base.
- `rase-semelle-{blanche|gomme-noire|orange-vif|violet-electrique}.png` : le calque de la semelle intercalaire seule, de même taille et même alignement. Restent ceux de la base, comme sur une vraie chaussure :
  - la semelle d'usure grise ;
  - le liseré corail ;
  - la pièce de talon corail.
- `rendus/rase-{lacets}-{semelle}.webp` : les 16 combinaisons déjà assemblées, en secours si la superposition pose problème.
- `rase-talon-initiales-fg.jpg` : la vignette du talon menthe avec « FG » brodé en blanc (1024×1024, fond blanc studio).
- `rase-talon-sans-initiales.jpg` : la même vignette, même cadrage, sans initiales, pour l'état « option non choisie ».
- `planche-perso.jpg` : la planche de contrôle des 16 combinaisons et des 2 talons.

## Couleurs
- Lacets :
  - blanc (pixels d'origine) ;
  - noir #2B2B2E ;
  - jaune fluo #E8FF2A ;
  - rose néon #FF2E95.
- Semelles :
  - blanche (pixels d'origine) ;
  - gomme noire #2E2E31 ;
  - orange vif #FF6A10 ;
  - **violet électrique #7A2BFF**.
- Le vert acide de la version cobalt est remplacé par le violet électrique, parce qu'il se fondait dans la tige menthe.

## Superposition (ordre des calques, de bas en haut)
1. `rase-base.png`
2. `rase-semelle-{couleur}.png`
3. `rase-lacets-{couleur}.png`

Les trois images ont la même taille. On les empile en position absolue dans le même conteneur, avec `width: 100%`, sans décalage :

```html
<div class="perso-apercu" style="position:relative">
  <img src="rase-base.png" alt="Rase, coloris menthe" style="display:block;width:100%">
  <img class="calque" id="semelle" src="rase-semelle-blanche.png" alt="" style="position:absolute;inset:0;width:100%">
  <img class="calque" id="lacets" src="rase-lacets-blanc.png" alt="" style="position:absolute;inset:0;width:100%">
</div>
```

- Pour changer une option, on remplace le `src` du calque concerné. Une transition `opacity` de 150 ms adoucit le changement.
- Les initiales n'apparaissent que sur la vignette du talon. Si l'option est cochée, on affiche `rase-talon-initiales-fg.jpg` et on ajoute 15 € au prix.

## Limites
- La personnalisation ne vaut que pour le coloris menthe.
- La base vient d'une Rase menthe régénérée avec des lacets blancs, sur un fond gris pour bien détourer les lacets. La silhouette est quasi identique à `rase-menthe.webp` (IoU 0,986 ; 975×468 contre 964×466), mais ce n'est pas exactement le même fichier.
- Les initiales « FG » sont fixes : c'est une démo, pas une saisie libre rendue en direct.
