# L1-2 — Créer les tables Supabase et les comptes essai ou membre

<!-- Relue le 2026-12-01 contre docs/architecture.md. Les écrans d'inscription ne sont pas dans les maquettes du lot 0 : la ligne est au parking. -->

**Lot :** 1  **Dépend de :** aucune  **Maquette :** pas d'écran d'inscription. Mêmes jetons que `_bmad-output/planning/maquettes/demo/index.html`.

Le compte Supabase est absent. Faustine le crée (L0-7). Cette story ne le crée pas.

## Le geste
Une personne s'inscrit puis se connecte sur son téléphone.

## Critères de fin
- [ ] Les sept tables de `docs/architecture.md` existent, avec ces colonnes-là
- [ ] Inscription et connexion marchent sur mobile (largeur 390)

## Jusqu'au bout
1. **Geste et inverse** — s'inscrire ou se connecter ouvre la session. Se déconnecter l'efface et ne supprime pas le compte.
2. **Icône** — sans icône. Boutons texte.
3. **Couleur** — `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`, comme la démo. Pas de couleur en dur.
4. **Hover et états** — bouton principal : fond `--cobalt`, survol fond et bordure `--ink` (maquette démo). Inactif : opacité 0,4. « compte déjà existant » si l'e-mail est déjà là. « Mauvais mot de passe » si le mot de passe ne correspond pas. Ces deux phrases restent distinctes. Pause : « Supabase est en pause. Le projet gratuit s’arrête après 7 jours sans activité. » Rien n'est écrit. Chargement : squelette. Focus visible : contour `--cobalt`.
5. **Données** — tables `comptes`, `seances`, `reservations`, `prospects`, `creneaux`, `compteurs`, `limites`. Colonnes et règles : `docs/architecture.md`, section Tables. Pas une colonne de plus.
6. **Test** — `tests/parity/l1-2/comptes.spec.ts`, viewport 390×780 : inscription, connexion, déconnexion, le compte est encore là après déconnexion, e-mail déjà pris, mauvais mot de passe.

## Valeurs
L'inscription publique crée un utilisateur Auth (e-mail + mot de passe) et une ligne `comptes.role` = `essai`. Le mot de passe reste dans Auth.

Un compte `membre` est déposé pour la démo. L'en-tête affiche « Membre de démo » pour ce compte, « Essai » pour un essai, et « Se déconnecter » dès qu'une session est ouverte. L'e-mail n'est pas affiché. L'e-mail et le mot de passe du membre sont `DEMO_MEMBER_EMAIL` et `DEMO_MEMBER_PASSWORD`, posés hors du dépôt au moment où Faustine crée Supabase. Aucune valeur dans le dépôt. Le rôle ne change aucun montant : il n'y en a pas.

Écrans `/inscription` et `/connexion`, coquille de la démo (marque « Club Ligne »). Champs : e-mail, mot de passe. Boutons : « Créer un compte », « Se connecter ». Le bouton est inactif tant que les deux champs sont vides. Après une session ouverte, l'écran est `/` tant que le planning n'existe pas.

La clé anonyme ne lit que `seances` et `reservations`. Elle ne lit pas `comptes`, `prospects`, `creneaux`, `limites`. Les écritures du visiteur passent par Next.js, clé serveur. Les séances et les réservations de démo sont déposées en L1-3.

## Hors de cette story
Pas de réservation. Pas d'e-mail. Pas de compte Supabase créé par l'agent.
