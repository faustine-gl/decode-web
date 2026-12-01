# L2-6 — Montrer les coulisses du scénario 2

<!-- Écrite le 2026-12-01 depuis l'intitulé de docs/lots.md, la maquette coulisses (scénario « acheter ») et docs/architecture.md. -->

**Lot :** 2  **Dépend de :** L1-5, L2-2, L2-3, L2-4  **Maquette :** `_bmad-output/planning/maquettes/coulisses/index.html`

## Le geste
Depuis la boutique, on ouvre les coulisses et on voit le stock réel.

## Critères de fin
- [ ] La carte Medusa affiche le stock réel d'une variante
- [ ] La carte Resend dit qu'aucune confirmation de commande n'est partie cette semaine, ou montre la dernière
- [ ] n8n, pas encore installé, est affiché en pause. Pas d'exécution inventée.

## Jusqu'au bout
1. **Geste et inverse** — « Ouvrir les coulisses » / « Fermer les coulisses », mêmes boutons que L1-5, sur la boutique, la fiche, le panier et la confirmation.
2. **Icône** — sans icône.
3. **Couleur** — jetons de la démo : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`.
4. **Hover et états** — comme L1-5. Vide, donnée Medusa absente : « La donnée source est vide. » Aucun e-mail de commande : « Aucun e-mail dans cet état. » Pause Supabase : le panneau ouvert montre « Supabase est en pause. Le projet gratuit s’arrête après 7 jours sans activité. » Pause n8n, qui est l'état normal de ce lot : « n8n est en pause. La machine Oracle ou Docker ne répond pas. » La carte Medusa reste lisible.
5. **Données** — stock Medusa de la variante. Phrase coulisses : le champ `coulisses` du `scenario` Sanity `acheter`, texte de `docs/textes.md`.
6. **Test** — `tests/parity/l2-6/coulisses-acheter.spec.ts` : ouvrir sur la boutique, lire « Route, pointure 40, stock 2. », fermer. Après la commande Route 42 de L2-2, la variante 42 lit un stock 6, et la confirmation de commande est proposable. Aucune étape « Alerte stock … Réussie. »

## Valeurs
Le panneau reprend le journal de L1-5. En dessous, pour ce scénario :

- titre « Acheter à la boutique » et la douleur de `docs/textes.md`
- « Phrase publiée », puis la phrase coulisses Sanity
- carte Medusa, variante par défaut Route pointure 40 : « {nom}, pointure {pointure}, stock {stock}. » Le 2 de départ vient du catalogue, pas d'un texte figé. Après une vente, le chiffre suit le stock.
- carte Resend : « Aucune confirmation de commande cette semaine. » tant qu'aucun e-mail de L2-3 n'est parti cette semaine. Sinon « Confirmation de commande envoyée {jour} {heure}. », heure de Paris, format de L1-3.
- lien « Lire la confirmation de commande ». Il ouvre le dernier e-mail de L2-3, ou « Aucun e-mail dans cet état. »

La maquette montre « Alerte stock, mardi 1 décembre, 14 h. Réussie. » Ce succès suppose le workflow du lot 3. On ne l'affiche pas. Pas de lien « Lire l’alerte stock ».

## Hors de cette story
Pas de workflow d'alerte stock, pas d'e-mail d'alerte, pas des coulisses des scénarios 3, 4 et 5, pas de schéma, pas des chiffres de la semaine.
