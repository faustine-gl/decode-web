# Blocs

Composants sans contenu Club Allure. Les textes, liens et données arrivent par les props. Les couleurs viennent des jetons.

## entete

- Type : navigation
- Dossier : `app/blocks/entete/`
- Variantes : `defaut`, `sur-photo` (fond transparent, texte `--on-photo`, par-dessus un hero)
- Props : `content` (marque, liens, réserver, connexion, mes séances, déconnexion), `chemin`, `session` (`prenom`, `initiale`, `email`) ou `null`, `deconnexion` (action)
- Jetons : `--surface`, `--border`, `--text`, `--accent`, `--accent-hover`, `--on-accent`, `--on-photo`, `--font-titre`, `--font-texte`, `--radius-bouton`, `--pad`, `--pad-mobile`
- États : déconnecté (lien « Se connecter » et bouton réserver) ; connecté (Mes séances, avatar, déconnexion). Pas d’état vide.
- Écrans : toutes les pages

## pied

- Type : navigation
- Dossier : `app/blocks/pied/`
- Variantes : aucune. Le pied porte `data-theme="labo"` pour rester sombre.
- Props : `content` (marque, ligne, signature)
- Jetons : `--bg`, `--text`, `--text-secondary`, `--border`, `--font-titre`, `--font-mono`, `--pad`
- États : un seul
- Écrans : toutes les pages

## coulisses

- Type : emplacement
- Dossier : `app/blocks/coulisses/`
- Variantes : aucune
- Props : `actif`. Si faux, le composant ne rend rien. Aucune pastille.
- Jetons : aucun
- États : inactif (défaut, `NEXT_PUBLIC_COULISSES` différent de `1`) ; actif mais vide
- Écrans : le layout. Le voile n’est pas dans ce lot.

## hero-photo

- Type : bandeau
- Dossier : `app/blocks/hero-photo/`
- Variantes : `accueil` (défaut), `salle` (photo plus basse), `planning` (même composition, sans boutons, dégradé `--scrim-texte`). Départ optionnel. Liens optionnels.
- Props : `content` (photo, textes, liens, départ optionnel, faits optionnels : chiffre, libellé, ligne)
- Jetons : `--bg`, `--on-photo`, `--on-photo-muted`, `--scrim-hero`, `--scrim-texte`, `--accent`, `--accent-hover`, `--on-accent`, `--bouton-fantome`, `--bouton-fantome-bord`, `--bouton-fantome-hover`, `--font-titre`, `--font-mono`, `--radius-bouton`, `--pad`, `--pad-mobile`
- États : départ absent (les sections suivantes portent l’état pause ou vide). Liens absents sur le planning. Un seul lien sur la salle.
- Écrans : accueil, salle, planning. Les faits ne sont posés que sur l’accueil. Le départ géant reste sur le planning.

## plan-schematique

- Type : plan
- Dossier : `app/blocks/plan-schematique/`
- Variantes : aucune. Douze repères de tapis, zones cliquables, cinq espaces.
- Props : `content` (légendes, points, espaces)
- Jetons : `--surface`, `--bg`, `--text`, `--text-secondary`, `--border`, `--accent`, `--accent-soft`, `--font-titre`, `--font-mono`, `--radius`, `--radius-bouton`, `--radius-tapis`, `--radius-tapis-mobile`
- États : zone au survol, zone choisie (`aria-pressed`), texte de la zone choisi. Pas de réservation.
- Écrans : accueil

## rail-paires

- Type : liste
- Dossier : `app/blocks/rail-paires/`
- Variantes : aucune
- Props : `paires` (nom, lien, image, alt)
- Jetons : `--surface`, `--border`, `--text`, `--accent`, `--font-titre`, `--radius`
- États : survol du nom. Pas d’étiquette sur la photo.
- Écrans : accueil

## plan-tapis

- Type : choix
- Dossier : `app/blocks/plan-tapis/`
- Variantes : aucune. Douze radios `name="tapis"`, désactivés si pris.
- Props : `content` (légendes de la salle, liste des tapis, numéro choisi, compte)
- Jetons : `--surface`, `--text`, `--text-secondary`, `--border`, `--accent`, `--on-accent`, `--bouton-fantome-bord`, `--font-titre`, `--font-mono`, `--radius`, `--radius-tapis`, `--radius-tapis-mobile`, `--radius-ecran`, `--radius-bande`, `--radius-mini`, `--radius-pastille`
- États : libre, pris, choisi (radio cochée), survol d’un libre. Le numéro choisi se recopie dans `[data-tapis-affiche]` sans script.
- Écrans : plan de salle

## liste-seances

- Type : liste
- Dossier : `app/blocks/liste-seances/`
- Variantes : `grande` (accueil), `dense` (prête, pas encore posée sur un écran)
- Props : `groupes` (jour, lignes : heure, titre, type, niveau, places, lien, libellé « bientôt », ou complet)
- Jetons : `--text`, `--text-secondary`, `--border`, `--surface`, `--font-titre`, `--font-mono`, `--radius-bouton`
- États : ligne de course réservable ; ligne complète (bouton inactif) ; séance sans tapis (`href` vide, libellé sans lien) ; annulation (`annulerId` et une action serveur). La liste vide est gérée par la page.
- Écrans : planning, salle, mes séances

## recapitulatif

- Type : récapitulatif
- Dossier : `app/blocks/recapitulatif/`
- Variantes : avec ou sans numéro de tapis (`afficheTapis`)
- Props : `content` (kicker, titre, quand, lignes, libellé du bouton, note)
- Jetons : `--surface`, `--border`, `--text`, `--text-secondary`, `--accent`, `--accent-hover`, `--on-accent`, `--font-mono`, `--radius`, `--radius-bouton`
- États : le bouton soumet le formulaire parent
- Écrans : accueil, plan de salle, planning, salle, mes séances

## tete-page

- Type : en-tête
- Dossier : `app/blocks/tete-page/`
- Variantes : avec ou sans photo. Avec photo : bandeau au-dessus du titre, ratio 21/9 (16/9 sur mobile).
- Props : `kicker`, `titre`, `photo` (src, alt) ou rien
- Jetons : `--text`, `--text-secondary`, `--font-titre`, `--font-mono`, `--on-photo`, `--bouton-fantome-hover`, `--radius-bande`, `--pad`, `--pad-mobile`
- États : un seul
- Écrans : mes séances

## bande-jours

- Type : navigation
- Dossier : `app/blocks/bande-jours/`
- Variantes : aucune. Sept liens, le premier marqué `aria-current="date"`. Le clic ne déplace pas la page.
- Props : `jours` (id, href, nom, numéro), `libelle`
- Jetons : `--surface`, `--text`, `--bg`, `--border`, `--font-titre`, `--font-mono`
- États : le jour courant est le premier
- Écrans : planning

## filtres-liens

- Type : filtre
- Dossier : `app/blocks/filtres-liens/`
- Variantes : aucune. Liens, pas de script. Le clic change l’adresse sans remonter la page (`scroll={false}`).
- Props : `groupes` (légende, liens avec `courant`)
- Jetons : `--surface`, `--text`, `--bg`, `--border`, `--text-secondary`, `--font-mono`, `--radius-pastille`
- États : lien courant (`aria-current="true"`)
- Écrans : planning

## billet-seance

- Type : carte
- Dossier : `app/blocks/billet-seance/`
- Variantes : aucune
- Props : `content` (kicker, date, heure, titre, détail, place, paire, annuler, note), `reservationId`, `annuler`
- Jetons : `--surface`, `--text`, `--text-secondary`, `--accent`, `--accent-hover`, `--on-accent`, `--font-titre`, `--font-mono`, `--radius-bande`, `--radius-bouton`, `--pad`
- États : le bouton annule. La note dit que la gestion de séance n’existe pas.
- Écrans : mes séances

## cartes-types

- Type : liste
- Dossier : `app/blocks/cartes-types/`
- Variantes : aucune
- Props : `content` (photo, cartes titre / méta / texte)
- Jetons : `--text`, `--text-secondary`, `--border`, `--on-photo`, `--font-mono`, `--radius`, `--radius-bande`
- États : un seul
- Écrans : salle

## cartes-coachs

- Type : liste
- Dossier : `app/blocks/cartes-coachs/`
- Variantes : aucune
- Props : `coachs` (prénom, ligne, disciplines)
- Jetons : `--surface`, `--text`, `--text-secondary`, `--border`, `--font-titre`, `--font-mono`, `--radius`
- États : un seul
- Écrans : salle

## choix-paire

- Type : choix
- Dossier : `app/blocks/choix-paire/`
- Variantes : aucune. Radios `paire` `oui` / `non`, défaut `non`.
- Props : `content` (titre, texte, deux options)
- Jetons : `--surface`, `--border`, `--text`, `--text-secondary`, `--accent`, `--radius`
- États : non coché par défaut, oui au clic
- Écrans : plan de salle

## etat

- Type : message
- Dossier : `app/blocks/etat/`
- Variantes : aucune
- Props : `message`
- Jetons : hérités de la page (`--text`)
- États : pause, erreur, vide, confirmation. `data-testid="etat"`.
- Écrans : accueil, plan de salle, planning, salle, mes séances, boutique (aucun modèle)

## cartes-formules

- Type : liste
- Dossier : `app/blocks/cartes-formules/`
- Variantes : la première carte a le bouton plein, les autres un bouton secondaire
- Props : `formules` (kicker, nom, prix déjà formaté, unité, texte, points, lien)
- Jetons : `--surface`, `--text`, `--text-secondary`, `--border`, `--accent`, `--accent-hover`, `--on-accent`, `--font-titre`, `--font-mono`, `--radius`, `--radius-bouton`
- États : un seul
- Écrans : formules

## faq

- Type : liste
- Dossier : `app/blocks/faq/`
- Variantes : la première question est ouverte
- Props : `titre`, `questions` (`q`, `r`)
- Jetons : `--text`, `--text-secondary`, `--border`, `--font-titre`
- États : ouvert, fermé
- Écrans : formules

## grille-produits

- Type : grille
- Dossier : `app/blocks/grille-produits/`
- Variantes : aucune. L’état vide est le bloc `etat`.
- Props : `cartes` (nom, prix, location, image, pastilles, liens), `vide`
- Jetons : `--bg`, `--surface`, `--text`, `--text-secondary`, `--border`, `--accent`, `--accent-hover`, `--on-accent`, `--font-titre`, `--font-mono`, `--radius`, `--radius-bouton`, `--radius-pastille`. La pastille lit `--teinte`, posée par le catalogue.
- États : grille, ou message vide
- Écrans : boutique

## fiche-produit

- Type : fiche
- Dossier : `app/blocks/fiche-produit/`
- Variantes : avec ou sans bloc Personnaliser. Le bloc n’est montré que pour le coloris prévu par le catalogue (menthe).
- Props : `content` (textes, coloris, pointures, prix, personnalisation), `action` (ajout au panier)
- Jetons : `--bg`, `--surface`, `--text`, `--text-secondary`, `--border`, `--accent`, `--accent-hover`, `--on-accent`, `--on-photo`, `--danger`, `--font-titre`, `--font-mono`, `--radius`, `--radius-bouton`, `--radius-pastille`. Le panneau lit `--panneau`.
- États : pointure disponible, pointure épuisée (radio inactive), coloris choisi, initiales cochées (le total affiché change), erreur de saisie ou de stock, barre d’actions en bas sur mobile
- Écrans : fiche produit

## panier-lignes

- Type : liste
- Dossier : `app/blocks/panier-lignes/`
- Variantes : lignes, ou vide (`PanierVide`)
- Props : `lignes`, actions quantité et retrait. Le vide a titre, texte et lien.
- Jetons : `--bg`, `--surface`, `--text`, `--text-secondary`, `--border`, `--font-titre`, `--radius`, `--radius-bouton`
- États : quantité 1 (moins inactif), quantité maximale (plus inactif), ligne retirée, panier vide
- Écrans : panier

## teintes

- Type : style
- Dossier : `app/blocks/teintes/`
- Variantes : aucune
- Props : aucune. La feuille vient du catalogue (teintes, panneaux, affichage du coloris choisi).
- Jetons : aucun hex dans le composant
- États : un seul
- Écrans : le layout
