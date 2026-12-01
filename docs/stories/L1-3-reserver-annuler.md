# L1-3 — Réserver et annuler une séance

<!-- Relue le 2026-12-01 contre docs/architecture.md et la maquette démo. -->

**Lot :** 1  **Dépend de :** L1-1, L1-2  **Maquette :** `_bmad-output/planning/maquettes/demo/index.html`

## Le geste
Une personne choisit une séance dans le planning et la réserve.

## Critères de fin
- [ ] Réserver ajoute une ligne `reservations` à `confirmee`
- [ ] Annuler passe cette ligne à `annulee` et la retire du planning, de « mes séances » et du décompte des places

## Jusqu'au bout
1. **Geste et inverse** — « Réserver » confirme la place. « Annuler la séance » la rend. « Garder la place » revient à « mes séances » sans écrire.
2. **Icône** — sans icône. Boutons texte de la maquette.
3. **Couleur** — jetons de la démo : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`.
4. **Hover et états** — principal : fond `--cobalt`, survol `--ink`. Quiet : survol `--paper`. Inactif : opacité 0,4. Complet, déjà réservée, séance commencée ou déjà annulée : bouton inactif. Planning vide : « Aucune séance à venir. » Mes séances vides : « Aucune séance confirmée. » Erreur : « Impossible de lire la donnée. » et « Réessayer ». La ligne déjà écrite ne change pas. Chargement : squelette, sans séance inventée. Pause Supabase : « Supabase est en pause. Le projet gratuit s’arrête après 7 jours sans activité. » Rien n'est écrit. n8n en pause ne bloque pas ces écrans : ils ne l'appellent pas.
5. **Données** — les cinq séances ci-dessous. Places restantes = `capacite` moins le nombre de `reservations` à `confirmee`. Ce nombre n'est pas une colonne.
6. **Test** — `tests/parity/l1-3/reserver-annuler.spec.ts`. L'horloge du test est figée à 15:00 Europe/Paris le jour du dépôt. Réserver Sortie longue, la voir dans mes séances, annuler, ne plus la voir, la place est revenue. Force reste « Complet ». Footing, déjà commencée, ne s'annule pas.

## Valeurs
Il faut une session. Sans session, ces écrans envoient vers `/connexion`.

Règles d'écriture, celles de `docs/architecture.md` : `debut` dans le futur, une place reste, une seule ligne `confirmee` pour le couple (`seance_id`, `compte_id`). Annuler seulement si `debut` est encore dans le futur. La ligne reste en base (`annulee`, `annule_le` posé). Les écrans ne montrent que `confirmee`.

Libellés : « Complet » à 0, « 1 place » à 1, « N places » au-delà. Heure affichée : `H h` si les minutes sont 00, sinon `H h MM` (ex. « 7 h », « 6 h 30 », « 12 h 15 »). Jour : « jeudi 3 décembre » dans une phrase, avec le jour en minuscule.

Phrases : « Place confirmée. » « Déjà annulée. Le bouton est inactif. » « Séance commencée. Le bouton est inactif. » « La place revient au planning. » « Séance annulée. La place est revenue au planning. »

Chemins : `/demo/planning`, `/demo/planning/{seanceId}`, `/demo/seances`, `/demo/annulation/{reservationId}`. `data-testid` de la maquette : `seance-{id}`, `places-{id}`, `reserver`, `annuler-{seanceId}`, `confirmer-annulation`, `garder`.

Le dépôt de démo se calcule le jour où on le lance, en Europe/Paris. L'horloge de référence est 15:00 ce jour-là, comme la maquette (mardi 1 décembre 2026, 15:00). On ne copie pas les dates de décembre : au 14 décembre elles seraient passées et réserver serait impossible.

| id | Titre | Début | Fin | Capacité | Autres `confirmee` | Le membre de démo |
|---|---|---|---|---|---|---|
| `footing` | Footing | le jour du dépôt, 06:30 | 07:15 | 20 | 4 | oui, déjà confirmée |
| `force` | Force | le jour du dépôt, 18:30 | 19:30 | 12 | 12 | non |
| `sortie` | Sortie longue | le lendemain, 07:00 | 08:30 | 8 | 6 | non |
| `renfo` | Renfo | deux jours après, 12:15 | 13:00 | 10 | 2 | oui, déjà confirmée |
| `simulation` | Simulation | cinq jours après, 10:00 | 11:30 | 10 | 3 | non |

Chaque « autre » place est une ligne `confirmee` d'un compte distinct `place-{seanceId}-{n}@exemple.fr`, rôle `essai`, créé avec la clé serveur. Le mot de passe de ces comptes est tiré au hasard et n'est pas écrit. Relancer le dépôt remplace les séances, ces comptes `place-*` et leurs réservations. Il ne supprime ni le membre, ni les comptes créés par le formulaire.

À 15:00 le jour du dépôt : Footing est commencée (elle reste dans mes séances, bouton d'annulation inactif). Force, Sortie longue, Renfo et Simulation sont au planning. Sortie longue a 2 places. Renfo est déjà prise par le membre : « Réserver » est inactif, « Annuler » est proposé.

## Hors de cette story
Pas d'e-mail (L1-4). Pas de coulisses (L1-5). Pas de phrase « L’e-mail de confirmation part. »
