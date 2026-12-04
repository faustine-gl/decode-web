# L0-3 — Décrire l'architecture des 7 technos

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L0-3-architecture partant de main, une PR. -->

**Lot :** 0  **Dépend de :** L0-1  **Maquette :** —

## Le geste
On sait, pour chaque écran, d'où vient sa donnée et quelle techno la produit.

## Critères de fin
- [x] `docs/architecture.md` existe
- [x] Schéma des flux entre Next.js, Supabase, Medusa, Sanity, Resend, n8n et Docker
- [x] Tables Supabase listées (comptes, séances, réservations, prospects, créneaux de rendez-vous, compteurs)
- [x] Les 4 workflows n8n décrits (déclencheur, étapes, sortie)
- [x] La prise de rendez-vous faite maison décrite : table des créneaux et réservation (construite au lot 3, puis retirée le 2026-12-03). Les e-mails de confirmation et de rappel de rendez-vous sont supprimés le 2026-12-04
- [x] Chaque écran du lot 0 a sa source de données

## Jusqu'au bout
1. **Geste et inverse** — chaque action (réserver, commander, contacter) a son annulation décrite
2. **États** — service en pause (Supabase, n8n) décrit pour chaque écran
3. **Données** — noms exacts des tables et des champs
4. **Test** — relecture par la propriétaire du projet

## Hors de cette story
Pas de code. Aucune techno hors des 7 décidées sans décision datée.
