# L1-2 — Supabase, Auth e-mail et mot de passe, compte démo

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L1-2-supabase-comptes partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-1  **Maquette :** hero A, lien « Se connecter »

## Le geste
Une personne se connecte avec son e-mail et son mot de passe, ou ouvre la démo en un clic.

## Critères de fin
- [ ] Tables créées selon `docs/architecture.md`, y compris `seances.coach`, `seances.duree_min`, `seances.niveau`
- [ ] Inscription et connexion Supabase Auth (e-mail + mot de passe) marchent sur téléphone
- [ ] « Essayer avec un compte démo » ouvre la session de `lea@ligne.club`
- [ ] « Se déconnecter » ferme la session et laisse le compte

## Jusqu'au bout
1. **Geste et inverse** — se connecter, ou « Essayer avec un compte démo » / « Se déconnecter ». La déconnexion ne supprime pas le compte.
2. **Icône** — pas d'icône. Boutons texte : « Se connecter », « Essayer avec un compte démo », « Se déconnecter ». Pas d'emoji. Le dépôt n'a pas de jeu d'icônes.
3. **Couleur** — `var(--action)` pour le bouton principal, `var(--action-hover)` au survol, `var(--ink)` pour le texte, `var(--muted)` pour le bouton inactif. Jetons de L1-0 seulement. Aucun hex dans le composant.
4. **Hover et états** — survol du bouton principal : `--action-hover`. Champs vides : le bouton du formulaire est inactif, le bouton démo reste actif. Mauvais mot de passe : on reste dehors, message distinct. Compte déjà existant : message distinct. Supabase en pause : message de pause, rien n'est créé.
5. **Test** — Playwright : inscription puis connexion puis déconnexion ; clic démo, la session est `lea@ligne.club`, puis déconnexion ; mauvais mot de passe reste dehors ; champs vides, le bouton du formulaire est inactif.

## Hors de cette story
Pas de réservation. Le mot de passe de `lea@ligne.club` n'est pas dans le dépôt. Pas d'écriture dans les tables : `SUPABASE_SERVICE_ROLE_KEY` n'est pas disponible. L'inscription passe par Auth seul.
