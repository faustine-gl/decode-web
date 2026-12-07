# L1-4 — Envoyer l'e-mail de confirmation avec Resend

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L1-4-email-confirmation partant de main, une PR. -->

**Lot :** 1  **Dépend de :** L1-3  **Maquette :** maquettes L0-6

## Le geste
Après avoir réservé, la personne reçoit l'e-mail de confirmation.

## Critères de fin
- [ ] E-mail reçu en moins d'une minute
- [ ] Tant que le domaine n'est pas acheté : envoi depuis le domaine de test de Resend, vers une adresse vérifiée seulement

## Jusqu'au bout
1. **Geste et inverse** — réserver envoie la confirmation / annuler envoie l'annulation. Les deux partent vers la même adresse vérifiée.
2. **Icône** — sans interface. L'e-mail n'est pas un écran.
3. **Couleur** — sans interface.
4. **Hover et états** — sans interface. Échec d'envoi : la réservation reste enregistrée. Pas d'envoi vers une adresse non vérifiée.
5. **Test** — réserver, l'e-mail de confirmation part ; annuler, l'e-mail d'annulation part. Les deux viennent du domaine de test.

## Hors de cette story
Pas de rappel J-1 (lot 3).
