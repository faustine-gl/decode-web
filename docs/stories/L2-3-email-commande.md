# L2-3 — Envoyer l'e-mail de commande

<!-- Écrite le 2026-12-01 depuis l'intitulé de docs/lots.md, l'e-mail « Confirmation de commande » et docs/architecture.md. -->

**Lot :** 2  **Dépend de :** L2-2, L1-4  **Maquette :** `_bmad-output/planning/maquettes/coulisses/index.html` (écran `email-commande`)

Resend et le domaine vérifié sont ceux de L0-7 et L1-4. Cette story ne crée pas le compte. L'envoi depuis le domaine attend la vérification.

## Le geste
Après la commande, la personne reçoit la confirmation, sans montant.

## Critères de fin
- [ ] E-mail reçu en moins d'une minute après la commande
- [ ] Le corps porte les modèles et les pointures, et la phrase « Paiement fictif, sans carte. »
- [ ] Aucun montant

## Jusqu'au bout
1. **Geste et inverse** — commander envoie cet e-mail depuis Next.js. Annuler la commande n'envoie pas d'e-mail : aucun des neuf n'est une annulation de commande.
2. **Icône** — sans interface.
3. **Couleur** — sans interface.
4. **Hover et états** — si Resend échoue, la commande reste payée et l'écran reste « Commande confirmée ». Pas de second envoi dans cette story.
5. **Données** — texte ci-dessous. Destinataire : `comptes.email` de la session. La maquette n'a pas de champ e-mail sur le panier. On n'en ajoute pas.
6. **Test** — `tests/parity/l2-3/email-commande.spec.ts` : commander Route 42, le message part en moins d'une minute avec `CL-1042` si c'est la première commande, sans `€`. Annuler n'envoie rien de plus.

## Valeurs
Expéditeur : `RESEND_FROM`.

- Objet : `Commande {id}`
- Corps : « Votre commande est confirmée. »
- Puis une ligne par article : « {id}. {nom}, pointure {pointure}. » et, si la quantité dépasse 1, « {id}. {nom}, pointure {pointure}, quantité {qte}. »
- Puis « Paiement fictif, sans carte. »

L'exemple de la maquette, première commande Route 42, est : objet « Commande CL-1042 », ligne « CL-1042. Route, pointure 42. »

## Hors de cette story
Pas d'alerte stock bas (lot 3). Pas d'e-mail d'annulation de commande. Pas de prix.
