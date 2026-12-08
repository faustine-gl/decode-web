# Blocs

Composants sans contenu Club Ligne. Les textes, liens et données arrivent par les props. Les couleurs viennent des jetons.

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
