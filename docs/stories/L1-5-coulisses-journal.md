# L1-5 — Afficher le journal en direct des coulisses

<!-- Relue le 2026-12-01 contre docs/architecture.md et la maquette coulisses, scénario « reserver », écrans fermé, ouvert et journal. -->

**Lot :** 1  **Dépend de :** L1-3  **Maquette :** `_bmad-output/planning/maquettes/coulisses/index.html`

## Le geste
Pendant qu'elle réserve, la personne voit la ligne apparaître dans les coulisses.

## Critères de fin
- [ ] La réservation `confirmee` apparaît en moins de 3 secondes
- [ ] L'annulation la retire de l'affichage

## Jusqu'au bout
1. **Geste et inverse** — « Ouvrir les coulisses » / « Fermer les coulisses ». Fermé, le texte est « Les coulisses sont fermées. »
2. **Icône** — sans icône. Boutons texte.
3. **Couleur** — jetons de la démo : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`.
4. **Hover et états** — principal : fond `--cobalt`, survol `--ink`. Quiet : survol `--paper`. Journal vide : « Aucune réservation confirmée. » Chargement : squelette. Erreur : « Impossible de lire la donnée. » et « Réessayer ». Pause Supabase, panneau ouvert : « Supabase est en pause. Le projet gratuit s’arrête après 7 jours sans activité. » Pause n8n : la même phrase n8n que l'architecture (« n8n est en pause. La machine Oracle ou Docker ne répond pas. ») puis « Le journal des séances continue. » Le journal des séances reste.
5. **Données** — titre de la séance, heure (format L1-3), statut « Confirmée ». Rien d'autre.
6. **Test** — `tests/parity/l1-5/journal.spec.ts` : ouvrir, réserver Sortie longue, la ligne est visible en moins de 3 secondes, l'e-mail du membre est absent du panneau, annuler, la ligne disparaît, fermer.

## Valeurs
Le bouton est sur `/demo/planning`, `/demo/planning/{seanceId}`, `/demo/seances` et `/demo/annulation/{reservationId}`. `data-testid` : `ouvrir-coulisses`, `fermer-coulisses`, `journal`, `vide`.

Le panneau ouvert s'abonne au temps réel Supabase sur `reservations` et `seances`. Il ne liste que les lignes `confirmee`. La ligne `annulee` reste en base et sort de la liste. Note visible : « En direct. Titre, heure, statut. Ni nom, ni e-mail. »

Pas de carte techno, pas d'exécution n8n, pas de schéma, pas de chiffres, pas des autres scénarios. La phrase coulisses publiée dans Sanity arrive avec le contenu (L2-4) et le scénario 2 (L2-6). Ici le panneau est le journal.

## Hors de cette story
Pas de coulisses des scénarios 2 à 5. Pas de workflow n8n.
