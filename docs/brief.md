# Brief — Vitrine Decode

Brouillon du 1er décembre 2026. Il devient le cadre quand `docs/decisions.md` contient la ligne `BRIEF VALIDÉ`. Jusque-là, on ne dessine pas les maquettes et on ne code pas.

## Promesse

Un dirigeant de PME voit son problème réglé sous ses yeux, puis les coulisses : les outils vraiment branchés, et pourquoi ceux-là.

## Pour qui

Dirigeants de PME, responsables marketing ou opérations, sur téléphone ou ordinateur, sans connaissance technique. L’objectif est un rendez-vous de 30 minutes pris.

## Dedans

- Cinq scénarios Club Ligne, avec leurs coulisses : réserver une séance, acheter à la boutique, un prospect qui ne se perd plus, le rapport du lundi, modifier son site seul.
- Le site de l’agence : accueil, trois offres, méthode, page stack, contact.
- Un rendez-vous de 30 minutes : le visiteur choisit un créneau. Le créneau est enregistré dans Supabase. n8n le traite. Pas de Google Agenda. Pas de Cal.com.

## Dehors

- Le prêt de chaussures.
- Un vrai paiement.
- Les technos qui restent en fiche sur la page stack.
- Le cas Loyal.e, et tout autre cas client, dans cette version.
- Les prix des offres sur la démo Club Ligne et sur les autres sites vitrine. Ils sont uniquement sur le site de l’agence. Faustine ne les fixe pas. Jusqu’au 11 décembre 2026, personne ne les fournit : les maquettes montrent l’emplacement, sans montant.

## Stack

Branchées : Next.js, Medusa sur Medusa Cloud, Sanity, Resend, n8n, Supabase, Docker. Hébergement : Vercel Hobby. Budget : 29 $ par mois pour Medusa Cloud. Le code déjà présent dans `web/` n’est pas repris. On repart des maquettes.

## Réussite

Trois personnes extérieures jouent un scénario sans aide en moins de 3 minutes, puis trouvent le rendez-vous. Faustine valide chaque lot. Marc-André relit la V1.

## Dates

- Maquettes et specs : du 2 au 11 décembre 2026.
- V1 : vendredi 22 janvier 2027. Ce jour-là, le créneau s’enregistre. L’e-mail de confirmation part avec n8n, au lot 3 (à partir du 25 janvier).
- Fin : vendredi 19 février 2027.

## Suite

Le lot 0 commence par les maquettes. Les offres montrent leur emplacement, sans montant, jusqu’au 11 décembre 2026.
