# L2-1 — Mettre le catalogue sur Medusa Cloud

<!-- Écrite le 2026-12-01 depuis l'intitulé de docs/lots.md, la maquette démo et docs/architecture.md. -->

**Lot :** 2  **Dépend de :** L1-1  **Maquette :** `_bmad-output/planning/maquettes/demo/index.html` (écran boutique)

Le compte Medusa Cloud est absent. Faustine le crée, offre Develop, 29 $ par mois (L0-7). Cette story ne le crée pas et ne passe pas ce montant sur le site.

## Le geste
On ouvre la boutique et les six modèles sont là, chacun avec ses pointures.

## Critères de fin
- [ ] Medusa Cloud répond, et `/demo/boutique` liste les six modèles
- [ ] Chaque modèle a les pointures 38, 40, 42 et 44, avec le stock de la maquette
- [ ] Aucun montant n'est affiché, aucun montant n'est écrit dans le catalogue

## Jusqu'au bout
1. **Geste et inverse** — ouvrir une tuile mène à la fiche (l'écran fiche est L2-2). Revenir à la boutique ramène à la grille.
2. **Icône** — sans icône. Tuiles de la maquette.
3. **Couleur** — jetons de la démo : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`.
4. **Hover et états** — tuile : bordure `--ink` au survol. Vide : « Aucune chaussure. » Chargement : squelette, sans modèle inventé. Erreur (Medusa injoignable) : « Impossible de lire la donnée. » et « Réessayer ». La donnée déjà en base ne change pas. Pause Supabase : la page reste, bannière « Supabase est en pause. Le projet gratuit s’arrête après 7 jours sans activité. Cette page reste. » Pause n8n : la page reste, bannière « n8n est en pause. La machine Oracle ou Docker ne répond pas. Cette page n’en a pas besoin. »
5. **Données** — les six produits ci-dessous. Monnaie du catalogue : euro. Le champ prix de Medusa reste sans valeur.
6. **Test** — `tests/parity/l2-1/catalogue.spec.ts` : six tuiles, stocks de Route, aucun caractère `€` sur la page.

## Valeurs
Chemin : `/demo/boutique`. `data-testid="tuile-{id}"`.

Titre « Boutique ». Phrase : « Six modèles. Vous choisissez la pointure sur la fiche. Le paiement de la démo est fictif. » Sous chaque nom : « Chaussure du club ».

| id | Nom | Photo | Texte alternatif | 38 | 40 | 42 | 44 |
|---|---|---|---|---|---|---|---|
| `route` | Route | `ligne-route.jpg` | La paire Route, vue de côté. | 4 | 2 | 7 | 0 |
| `force` | Force | `ligne-force.jpg` | La paire Force, de face. | 1 | 3 | 0 | 5 |
| `piste` | Piste | `ligne-paire.jpg` | La paire Piste, sur le sol de la salle. | 6 | 2 | 2 | 8 |
| `sentier` | Sentier | `ligne-route.jpg` | La paire Sentier, vue de côté. | 0 | 4 | 1 | 3 |
| `tempo` | Tempo | `ligne-force.jpg` | La paire Tempo, de face. | 9 | 0 | 4 | 2 |
| `relais` | Relais | `ligne-paire.jpg` | La paire Relais, sur le sol de la salle. | 3 | 5 | 6 | 1 |

Les photos sont celles de `_bmad-output/planning/maquettes/`. Une variante Medusa = une pointure, avec ce stock. Pas de septième modèle.

Variables, sans valeur dans le dépôt : `MEDUSA_BACKEND_URL`, `MEDUSA_PUBLISHABLE_KEY`. `MEDUSA_ADMIN_TOKEN` ne passe pas par le navigateur.

Si Medusa refuse d'enregistrer un produit sans prix, on s'arrête. On n'invente pas un montant, même zéro.

## Hors de cette story
Pas de fiche, pas de panier, pas de commande (L2-2). Pas d'e-mail. Pas d'alerte stock. Pas de compte Medusa créé par l'agent.
