# L1-1 — Déployer l'app Next.js sur Vercel

<!-- Relue le 2026-12-01 contre docs/architecture.md et la maquette agence. -->

**Lot :** 1  **Dépend de :** aucune  **Maquette :** `_bmad-output/planning/maquettes/agence/index.html` (accueil, état vide)

Le compte Vercel est absent. Faustine le crée (L0-7). Cette story ne le crée pas. Tant qu'il manque, la production ne peut pas répondre.

## Le geste
On ouvre l'adresse Vercel et la page d'accueil répond.

## Critères de fin
- [ ] L'adresse de production, sur Vercel Hobby, répond 200 sur `/`
- [ ] Chaque PR a une prévisualisation qui répond 200 sur `/`

## Jusqu'au bout
1. **Geste et inverse** — déployer la production. L'inverse : promouvoir le déploiement précédent, depuis Vercel, sans nouveau commit.
2. **Icône** — sans icône. La maquette utilise des boutons texte.
3. **Couleur** — jetons de la maquette : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`. Aucune couleur en dur hors de ces jetons.
4. **Hover et états** — bouton principal : fond `--cobalt`, texte `--card`. Bouton inactif : opacité 0,4, le survol ne change rien. Focus visible : contour `--cobalt`. Chargement : squelette, sans texte inventé. Erreur : « La page ne s’affiche pas. Rien n’a été changé. » et « Réessayer ». 404 : « Cette page n’existe pas. » et « Retour à l’accueil ».
5. **Données** — voir ci-dessous. Aucun secret dans le code ni dans le dépôt.
6. **Test** — `tests/parity/l1-1/accueil.spec.ts` : `/` s'ouvre, la notice d'accueil vide est là, un chemin inconnu montre la 404. La prévisualisation de la PR répond 200 sur `/`.

## Valeurs
L'app neuve est dans `app/`. Le dossier `web/` ne change pas : la décision du 2026-12-01 l'abandonne. Vercel Hobby déploie `app/`, lié au dépôt `faustine-gl/decode-web`. Web Analytics est activé et compte les pages vues. Pas d'événements.

`/` affiche l'accueil vide de la maquette, pas encore le document Sanity (L2-4) :

- notice « La promesse n’est pas encore publiée. »
- les trois étapes qui suivent le bouton, texte de `docs/textes.md`
- « Réserver 30 minutes » (`data-testid="cta-reserver"` et `cta-hero`), inactif : le panneau de créneaux est le lot 3
- « Voir la démo » (`data-testid="cta-demo"`), inactif jusqu'à L2-4
- marque « Decode »

Chemins réservés. Cette story ne construit que `/`, la 404 et la page d'erreur. Les autres répondent 404 en attendant leur story.

| Chemin | Story |
|---|---|
| `/` | L1-1, textes en L2-4 |
| `/methode` | L2-4 |
| `/contact` | L2-5 |
| `/inscription`, `/connexion` | L1-2 |
| `/demo` | L2-4 |
| `/demo/planning`, `/demo/planning/{seanceId}` | L1-3 |
| `/demo/seances`, `/demo/annulation/{reservationId}` | L1-3 |
| `/demo/boutique` | L2-1 |
| `/demo/boutique/{produitId}`, `/demo/panier`, `/demo/commande` | L2-2 |

`/rendez-vous/annuler` est réservé au lot 3 (`docs/architecture.md`). Ne pas l'employer ici.

## Hors de cette story
Pas de contenu Sanity, pas de boutique, pas de Supabase, pas de compte Vercel créé par l'agent.
