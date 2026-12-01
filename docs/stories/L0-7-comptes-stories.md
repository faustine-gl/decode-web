# L0-7 — Créer les comptes et préparer les stories des lots 1 et 2

<!-- 1 à 2 jours de travail. Un sous-agent, une branche story/L0-7-comptes-stories partant de main, une PR. -->

**Lot :** 0  **Dépend de :** L0-4 à L0-6  **Maquette :** —

## Le geste
Les comptes existent et les stories des lots 1 et 2 sont prêtes à confier.

## Critères de fin
- [ ] Comptes créés : Vercel, Supabase, Medusa Cloud, Sanity, Resend (domaine vérifié), Oracle
- [x] Aucun secret dans le dépôt (variables d'environnement seulement)
- [x] Stories L1-1 à L1-5 relues, L2-1 à L2-7 écrites
- [ ] `MAQUETTES LOT 0 VALIDÉES` écrit dans `decisions.md`

Seule la propriétaire écrit cette ligne dans `decisions.md`. Cette story ne l'ajoute pas. Le lot 0 n'est pas fini tant que la ligne et les six comptes manquent.

## Comptes

Aucun des six n'existe. Cette story ne les crée pas et n'écrit aucun nom de compte : le nom reste hors du dépôt. La propriétaire (Faustine) les crée. Les clés sont les variables de `docs/architecture.md`, sans valeur dans le dépôt.

| Service | Qui le crée | État | Fermer plus tard |
|---|---|---|---|
| Vercel Hobby | Faustine | Absent | Supprimer le projet Vercel, puis le compte Hobby s'il ne sert plus. Le dépôt GitHub reste. |
| Supabase, offre gratuite | Faustine | Absent | Supprimer le projet dans ses réglages. La pause après 7 jours sans activité n'est pas une fermeture. |
| Medusa Cloud, offre Develop, 29 $ par mois | Faustine | Absent | Résilier l'offre pour arrêter le prélèvement, puis supprimer le projet. Seul abonnement payant. |
| Sanity | Faustine | Absent | Supprimer le projet Sanity. Le compte Studio n'est pas une ligne `comptes`. |
| Resend, avec domaine vérifié | Faustine | Absent. Une fois créé : en attente tant que le domaine n'est pas vérifié. | Retirer le domaine, révoquer les clés, supprimer le compte. Le domaine et `RESEND_FROM` restent hors du dépôt. |
| Oracle Always Free | Faustine | Absent. Une fois créé : en attente si la région n'a plus de capacité gratuite. | Supprimer l'instance et son disque. Une machine coupée pour inactivité n'est pas une fermeture. |

Oracle sert au lot 3. Le créer au lot 0 fait partie du critère de fin, sans installer Docker ici.

## Relecture

L1-1 à L1-5 sont alignées sur `docs/architecture.md` et les maquettes `_bmad-output/planning/maquettes/agence/index.html`, `demo/index.html`, `coulisses/index.html`. L2-1 à L2-7 sont écrites depuis les intitulés de `docs/lots.md`.

Écarts retenus dans ces stories :

- L1-1 sert l'accueil vide. Les textes Sanity arrivent en L2-4. Le rendez-vous reste inactif jusqu'au lot 3.
- Les séances de démo gardent les écarts de la maquette (horloge 15 h, Europe/Paris), pas les dates du 1er au 6 décembre 2026.
- L'e-mail d'annulation de séance et les écrans d'inscription sont déjà au parking : les stories fixent le minimum jouable, sans nouvelle maquette.
- L2-6 ne copie pas l'exécution n8n « réussie » de la maquette. n8n est au lot 3 : la carte est en pause.
- La page Outils et les seize fiches restent au lot 4.

## Jusqu'au bout
1. **Geste et inverse** — Faustine crée chaque compte. La colonne « Fermer plus tard » dit comment le fermer.
2. **États** — Resend en attente de vérification du domaine. Oracle en attente de capacité.
3. **Données** — propriétaire : Faustine. Nom de chaque compte hors dépôt.
4. **Test** — chaque service répond une fois le compte créé. Aujourd'hui ils sont absents, le test ne passe pas.

## Hors de cette story
Aucun abonnement payant autre que Medusa Cloud (29 $ par mois). Pas de code produit. Pas de modification du brief ni de la stack. Pas de ligne `MAQUETTES LOT 0 VALIDÉES`.
