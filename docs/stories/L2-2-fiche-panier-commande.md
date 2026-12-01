# L2-2 — Choisir une pointure, commander, annuler

<!-- Écrite le 2026-12-01 depuis l'intitulé de docs/lots.md, la maquette démo et docs/architecture.md. -->

**Lot :** 2  **Dépend de :** L2-1, L1-2  **Maquette :** `_bmad-output/planning/maquettes/demo/index.html` (fiche, panier, confirmation)

## Le geste
Une personne choisit une pointure, la met dans le panier et commande sans carte.

## Critères de fin
- [ ] Commander crée une commande Medusa, marquée payée, sans prestataire bancaire, et retire le stock
- [ ] Annuler depuis la confirmation passe la commande annulée et rend le stock de chaque pointure
- [ ] Aucun montant n'apparaît

## Jusqu'au bout
1. **Geste et inverse** — « Ajouter au panier », « Retirer », « Commander », « Annuler la commande ». « Retour à la boutique » ne défait pas la commande.
2. **Icône** — sans icône.
3. **Couleur** — jetons de la démo : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`.
4. **Hover et états** — principal : fond `--cobalt`, survol `--ink`. Quiet : survol `--paper`. Inactif : opacité 0,4. Pointure à stock 0 : bouton inactif, libellé « {pointure}, épuisée ». Sans pointure choisie, « Ajouter au panier » est inactif. Panier vide : « Le panier est vide. » et « Commander » inactif. Confirmation vide : « Aucune commande. » Erreur : « Impossible de lire la donnée. » et « Réessayer ». Rien n'est commandé. Chargement : squelette. Pause n8n : bannière de L2-1, la commande et l'écran partent quand même. Pause Supabase : la page reste, la commande n'est pas dans Supabase.
5. **Données** — stocks de L2-1. Numéro visible `CL-1042` pour la première commande, puis +1.
6. **Test** — `tests/parity/l2-2/commander-annuler.spec.ts` : Route, pointure 42, stock 7, ajouter, commander, le stock passe à 6, annuler, le stock revient à 7. La pointure 44 de Route ne s'ajoute pas. Aucun `€`.

## Valeurs
Il faut une session. Sans session, fiche, panier et confirmation envoient vers `/connexion`. Un essai commande comme un membre.

Chemins : `/demo/boutique/{produitId}`, `/demo/panier`, `/demo/commande`. `data-testid` : `pointure-{pointure}`, `ajouter`, `commander`, `retirer-{produitId}-{pointure}`, `annuler-commande`, `numero-commande`.

Fiche. Phrase : « Choisissez une pointure. Une pointure au stock 0 ne s’ajoute pas. » Pointure en stock : « {pointure}, {stock} en stock ». On ne dépasse pas le stock. Ajouter ouvre le panier.

Panier. Phrase : « La commande confirme sans carte. » Ligne : « {nom}, pointure {pointure} », « Quantité {qte} », bouton « Retirer ». Retirer enlève 1, et la ligne à 0.

Commande. Pas de formulaire de carte. Medusa enregistre un paiement fictif, marqué payé. L'écran confirmé : titre « Commande confirmée », phrase « {id}. Paiement fictif, marqué payé, sans carte. » Après annulation : titre « Commande annulée », phrase « Le stock de chaque pointure est revenu. » Le bouton « Annuler la commande » n'est plus là. L'annulation reste possible : la démo n'expédie pas.

L'e-mail n'est pas envoyé ici (L2-3). La phrase de la maquette « L’e-mail de confirmation part. » n'est pas affichée.

## Hors de cette story
Pas d'e-mail (L2-3). Pas d'alerte stock (lot 3). Pas de vrai paiement. Pas de prix.
