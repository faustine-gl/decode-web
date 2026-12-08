# Fiche produit Rase : notes (v3 VALIDÉE, 8 déc. 13:21)

**Validé par Faustine le 8 déc. à 13:21** : 4 coloris, barre mobile, « Louer » en bouton principal, fond du panneau en COULEUR OPPOSÉE au coloris (pas ton sur ton).

| Coloris | Panneau (opposé) | Point d'accent |
|---|---|---|
| Cobalt | orange brûlé #B8501E → #5A1E08 | citron #D7F23C |
| Braise | bleu profond #1D5A9E → #0A2246 | #FF9A6B |
| Menthe | framboise #8A2456 → #3A0A22 | #7FE3C4 |
| Nuit | bleu Decode #3D48FF → #151B86 | #E8EDF2 |

Texte blanc sur panneau : 5,0 à 8,5:1. Repère passé en blanc plein. v2 ton sur ton archivée dans `v2-ton-sur-ton/`.


Version 1 (blanche, faite par Claude Code) archivée dans `v1-blanc/`. La v2 a été faite par Grok directement, sans Claude Code (0 $).

## Fichiers
- `fiche-produit-basket.html` : page de travail (utilise `ligne.css` et les images du dossier).
- `fiche-produit-basket-autonome.html` : même page, CSS et images intégrés (environ 1,7 Mo).
- `png/fiche-<coloris>.png` (1440, pleine page) et `-ecran1.png` (premier écran) pour cobalt, braise, menthe, nuit ; `png/fiche-cobalt-mobile.png` et `-ecran1`, `png/fiche-braise-mobile-ecran1.png` (390).
- Images générées (fictives) : `rase-cobalt|braise|menthe|nuit.webp` (profil détouré), `rase-cobalt-34.webp` (trois quarts détouré), `rase-cobalt-detail.jpg` (talon), `rase-ambiance.jpg` (tapis du club). Originaux non détourés dans `img-src/`. Détourage : rembg (isnet), venv dans `/workspace/vitrine-decode/.venv-rembg`, script `decoupe_rembg.py`.

## Ce qui change
- **Baskets** : même modèle fictif Rase, même profil, 4 coloris : Cobalt (accent citron), Braise (accent prune), Menthe (accent corail), Nuit (accent bleu Decode). Aucun logo ni bande de marque.
- **Moins blanc** : la basket est posée sur un grand panneau teinté (dégradé profond du coloris) avec le mot géant du coloris. Le panneau, les vignettes, le repère et le filet du bloc « essai » suivent le coloris choisi (CSS `:has`, sans JavaScript). Le bloc détails passe en bande sombre Labo (#151A21) avec un point d'accent.
- **Reste en Clair** : la colonne d'infos et d'achat garde le fond #F5F5F5, le bleu d'action unique #3D48FF.
- **Mobile** : barre collée en bas « Louer en 40 » + « Acheter », visible dès le premier écran ; la pastille des coulisses remonte au-dessus. Le nom et le coloris tiennent sur une ligne, coloris et pointures juste sous la photo.
- **Vues annexes** (trois quarts, talon, ambiance) : uniquement en cobalt, mention « coloris cobalt » sur la vue.
- **Arrondis** : ceux de Ligne (cartes 10 px, boutons 5 px). La règle des 2 px est celle de decode-design, pas de Ligne.

## Contrastes (WCAG)
Texte blanc sur panneau (teinte la plus claire) : cobalt 8,7:1, braise 7,5:1, menthe 6,0:1, nuit 14,3:1 ; repère à 82 % : 4,6 à 10:1. Bleu d'action sur #F5F5F5 5,4:1, texte discret 5,3:1, gris sur bande sombre 5,9:1.

## Avis franc
- La page a enfin du caractère : le coloris devient l'événement de la page, c'est le bon usage du Hero produit.
- Les vues annexes n'existent qu'en cobalt : en vrai, il faudrait 3 vues par coloris.
- Rendu PNG pleine page mobile : la barre collée apparaît au milieu de la capture (artefact de capture) ; le premier écran (`-ecran1`) montre le vrai rendu.
- Rien n'est encore branché au panier (pointure et coloris non repris), comme en v1.
