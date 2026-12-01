# L1-4 — Envoyer l'e-mail de confirmation avec Resend

<!-- Relue le 2026-12-01 contre docs/architecture.md et l'e-mail « Confirmation de réservation » de la maquette coulisses. -->

**Lot :** 1  **Dépend de :** L1-3  **Maquette :** `_bmad-output/planning/maquettes/coulisses/index.html` (écran `email-reservation`)

Le compte Resend est absent, et le domaine n'est pas vérifié. Faustine les crée (L0-7). Cette story ne les crée pas. « Envoyé depuis le domaine Decode » attend que le domaine soit vérifié. Tant qu'il est en attente, le critère ne passe pas. Le domaine et l'adresse restent hors du dépôt : la variable est `RESEND_FROM`.

## Le geste
Après avoir réservé, la personne reçoit l'e-mail de confirmation.

## Critères de fin
- [ ] E-mail reçu en moins d'une minute
- [ ] Envoyé depuis `RESEND_FROM`, une fois le domaine vérifié

## Jusqu'au bout
1. **Geste et inverse** — réserver envoie la confirmation. Annuler envoie l'annulation. Les deux partent de Next.js, après l'écriture Supabase.
2. **Icône** — sans interface. L'e-mail n'est pas un écran de l'app.
3. **Couleur** — sans interface.
4. **Hover et états** — si Resend échoue, la réservation reste `confirmee` et `confirmation_envoyee_le` reste vide. Même règle pour l'annulation : la ligne reste `annulee`, `annulation_envoyee_le` reste vide. L'écran de L1-3 ne change pas de phrase.
5. **Données** — textes ci-dessous. Pas de montant, pas d'offre.
6. **Test** — `tests/parity/l1-4/email-confirmation.spec.ts` : réserver Sortie longue pose `confirmation_envoyee_le` et le message part en moins d'une minute. Annuler pose `annulation_envoyee_le`. Un échec d'envoi laisse l'horodatage vide et la ligne en place.

## Valeurs
Destinataire : `comptes.email`. Expéditeur : `RESEND_FROM`.

Confirmation, calquée sur la maquette (l'exemple y est Renfo, jeudi 3 décembre, 12 h 15) :

- Objet : `Place confirmée — {titre}`
- Corps : « Votre place est confirmée. » puis « {titre}, {jour}, {heure}. »

Annulation. Elle est exigée par cette story et absente des neuf e-mails de L0-6. La maquette manque encore (ligne déjà au parking). En attendant, le même moule, sans phrase nouvelle :

- Objet : `Place annulée — {titre}`
- Corps : « Votre place est annulée. » puis « {titre}, {jour}, {heure}. »

`{jour}` et `{heure}` suivent le format de L1-3. Rien d'autre dans le message : pas de prix, pas de lien, pas de nom.

## Hors de cette story
Pas de rappel J-1 (lot 3). Pas d'autre e-mail. Pas de compte Resend créé par l'agent.
