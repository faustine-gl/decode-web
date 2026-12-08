# Contexte commun : maquettes de TOUTES les pages de la vitrine Club Ligne

Tu travailles pour Faustine (Decode Pro). Vitrine Decode = une démo jouable et fonctionnelle, « Club Ligne », un club de sport en salle. Tu fais des MAQUETTES DE DESIGN statiques (HTML/CSS) à valider par Faustine. Ce n'est PAS du code du site. Tu n'écris que dans le dossier courant. Les pages de l'agence (accueil agence, méthode, outils, fiches, contact) ne sont PAS dans la vitrine.

## Ce qui est validé (ne dérive pas)
- Hero A (Figma, ref/hero-A-24-207.jpg) : grande photo de salle immersive plein écran, titre court, une action principale + une secondaire. La photo est ./hero-photo.jpg (une salle de tapis de course face aux fenêtres).
- Page salle « Mix 1+3 » (ref/salle-mix13.jpg) : photo immersive + liste de séances aérée : grande heure, titre, coach, durée, niveau, places restantes, bouton Réserver.
- Voile / coulisses (ref/fig04-p4-veilD2.jpg, ref/fig04-p4-resD.jpg, ref/fig04-p4-cartD.jpg) : calque sombre semi-transparent par-dessus le site (le site reste lisible dessous), annotations numérotées ancrées sur les éléments, JetBrains Mono, cadre ; la « chaîne complète » en 3 étapes est l'objet fort. Pastille discrète bleue en bas à droite « Voir ce qui vient de se passer » sur TOUTES les pages (fermée).
- Étiquette « Image générée – fictive » sur chaque photo. Signature discrète « Démo par Decode » dans le pied de page.
- Typo : Barlow (texte), Barlow Condensed (titres), JetBrains Mono (données, coulisses), via Google Fonts. Marque : le mot « LIGNE ». Pas d'emoji, pas d'icônes dessinées sauf le plan de salle.
- Une seule couleur d'action : bleu Decode #3D48FF (+ un hover un peu plus foncé).
- Navigation : Planning, Formules, Boutique, La salle, Se connecter (connecté : Mes séances, avatar Léa).
- Contenu en français, tutoiement exclu (vous), données fictives, AUCUN prix affiché (décision : « sans prix »).

## Décisions de Faustine du 8 décembre (priorité)
- PALETTE MIX : thème « Labo » (sombre) pour l'accueil et le plan de salle ; thème « Clair » (blanc/noir/gris, action #3D48FF) pour toutes les autres pages pratiques (planning, réservation, compte, formules, boutique, panier, etc.). Le thème « Papier » (beige) est REFUSÉ : n'en mets nulle part. Hex Labo : fond #0C0F13, carte #151A21, encre #E8EDF2, discret #8C97A3, filet #2A323D, action #3D48FF. Hex Clair : fond #F5F5F5, carte #FFFFFF, encre #111111, discret #666666, filet #DDDDDD, action #3D48FF (cf. ref/tokens-provisoires.css).
- Le club propose d'autres séances que la course (ex. entraînement hybride, renforcement). Le choix du tapis / plan de salle ne vaut que pour les séances de COURSE ; les autres séances se réservent comme une simple place (éventuellement un nombre de places restantes, pas de plan).
- Le titre « On court ici. » est trop étroit : propose un titre qui couvre tout le club (course + hybride + renfo), court, en français, qui garde UN SEUL élément géant (l'idée « 18:30 » du prochain départ) ; ne le surcharge pas.
- Les boutons « Réserver » de la liste mènent à la réservation de la séance choisie (pas toujours 18:30).
- Sur mobile, le plan des 12 tapis fait 2 rangées de 6.
- Le premier essai (accueil) est dans ref/accueil-mix-v1.html : garde sa bonne structure (hero, plan, semaine), corrige ce qui précède.

## Cadrage (extraits dans ref/) : lis ref/decisions.md (décisions 2026-12-03 sur les pages : accueil visiteur, accueil membre, planning, séance confirmée annuler/déplacer, formules sans prix, option paire pendant le cours, boutique louer/acheter sans prix, connexion avec « Essayer avec un compte démo » (lea@ligne.club), backoffice salle (salle@ligne.club)), ref/textes.md, ref/ecrans-architecture.md (états : vide, erreur, « Supabase en pause »), ref/L0-5-maquettes-demo.md, ref/L1-6-accueil.md, ref/L1-7-salle.md. Ignore design-ancien-rejete.md (design rejeté) ; ne lis aucun autre fichier.

## Images disponibles dans le dossier (toutes générées, étiquette « Image générée – fictive » à chaque fois) : ./hero-photo.jpg (salle de tapis), ./photo-hybride.jpg (entraînement hybride, 16:9), ./photo-paire-ambiance.jpg (baskets sombres sur un banc), ./chaussure-blanche.jpg et ./chaussure-grise.jpg (carrés, fond clair, pour la boutique ; 6 modèles fictifs en réutilisant ces 2 images avec des noms/coloris différents, ou aplats « photo à fournir »). Données : coachs Inès, Rafik, Maëlle ; séances Tempo 45 (course), Fractionné court (course), Footing en salle (course), Côtes (course), Hybride 40 (hybride), Renfo bas du corps (renfo) ; niveaux 1 à 3.

## Règles de fabrication
- Un fichier HTML autonome par page ; le CSS COMMUN est dans ./ligne.css (variables par thème : <body class="theme-labo"> ou <body class="theme-clair">), chaque page ne contient que son CSS propre. Pas de JavaScript. Pages RESPONSIVE : largeur 1440 px desktop et media query ≤ 768 px pour mobile 390 px (je rendrai les deux).
- Soigne le rendu : fait main, pas template générique. Cohérence stricte entre pages (en-tête, pied, boutons, cartes, séances, pastille des coulisses).
- Ne fais AUCUN rendu PNG (je m'en charge). Ne modifie aucun autre dossier.
