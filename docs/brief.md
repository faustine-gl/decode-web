# Brief

<!-- 1 page. Reporté depuis la Page de cadrage du 1er décembre 2026 (onglet Vitrine Decode).
     Gelé le 2026-12-01 : « BRIEF VALIDÉ » est dans decisions.md. Pour le rouvrir : une ligne « BRIEF ROUVERT ». -->

| | |
|---|---|
| Commanditaire | Decode (vitrine de l'agence) |
| Validation | La propriétaire du projet à la fin de chaque lot, puis le tuteur à la V1 |
| Échéance | V1 le vendredi 22 janvier 2027. Fin le vendredi 19 février 2027, marge comprise. Compter 2 à 3 jours par semaine |

## Problème et cible
Un prospect lit une liste de technos sans voir ce qu'elles font pour son métier.
Nature du site : cadrage A du 4 décembre 2026. Une seule démo jouable derrière le site de l'agence, fonctionnelle, avec de vraies stacks branchées. Club Ligne est cette démo. Les coulisses se mettent par-dessus. L'accueil, la méthode, les outils, les fiches et le contact sont le site de l'agence.
Cible : dirigeants de PME, responsables marketing ou opérations, sur téléphone ou ordinateur, sans connaissance technique.
La promesse « Votre problème, réglé sous vos yeux » est sur le site de l'agence, pas ici.

## Succès mesurable
3 personnes extérieures jouent un scénario sans aide en moins de 3 minutes.
Le rendez-vous et la vente se mesurent sur le site de l'agence, pas ici.

## MVP
**Dedans** (5 au maximum)
- 5 scénarios Club Ligne avec leurs coulisses (réserver, acheter, prospect entrant, rapport du lundi, modifier son site seul)
- L'essai d'une paire pendant le cours, en option. Le cours se fait aussi sans paire. Les formules : séance d'essai, carte de séances, abonnement. Sans prix.
- La méthode en 3 étapes et la page stack (une fiche par techno non branchée)

**Dehors**
- Les offres et les prix d'appel : Decode ne vend rien pour l'instant
- Le calculateur de temps perdu
- Un vrai paiement
- Brancher les 16 technos qui restent en fiche

## Techno
7 technos branchées pour de vrai : Next.js, Medusa (Docker local en développement), Sanity, Resend, n8n, Supabase, Docker. Hébergement de l'app sur Vercel Hobby. Pas de Medusa Cloud. L'hébergement de production de Medusa se décide au lot 2 (2026-12-07).
Viennent avec : React, TypeScript, Node.js, PostgreSQL.
Pourquoi : 7 outils cohérents qu'une personne seule peut tenir, qui couvrent site, boutique, contenu, e-mail et automatisation.

| Techno | Rôle | Lot |
|---|---|---|
| Next.js | L'app unique : pages de l'agence, démo Club Ligne, coulisses, routes API | 1 |
| Supabase | Comptes, séances, réservations, prospects ; le temps réel alimente le journal des coulisses | 1 |
| Resend | Tous les e-mails (confirmation, rappel J-1, alerte stock, accusé de contact, rapport du lundi) | 1 |
| Vercel | Héberge l'app, une prévisualisation par PR, Web Analytics (pages vues) | 1 |
| Medusa | La boutique : chaussures, pointures, stock, panier, commande avec paiement fictif | 2 |
| Sanity | Tous les contenus ; scénario 5 : on modifie le site sans code | 2 |
| n8n | Les 4 automatisations (rappel J-1, alerte stock bas, prospect entrant, rapport du lundi) | 3 |
| Docker | Fait tourner Medusa en développement, et n8n. L'hébergement de n8n se décide au lot 3 : Oracle a échoué (2026-12-07). | 3 |

En fiche seulement (page stack, lot 4) : Webflow, Payload, Strapi, Shopify, Squarespace, Vendure, Make, Zapier, Power Automate, HubSpot, Twenty, Airtable, Pennylane, Neon, Metabase, Cloudflare.

## Budget et comptes
Pas de Medusa Cloud, pas de 29 $ (2026-12-07). Tout ce qui tourne maintenant est gratuit.
- Supabase gratuit : le projet se met en pause après 7 jours sans activité.
- Resend gratuit : 3 000 e-mails par mois, 100 par jour. Tant que le domaine n'est pas acheté, l'envoi part du domaine de test de Resend, vers une adresse vérifiée seulement.
- n8n : Oracle a échoué. L'hébergement se décide au lot 3. En développement, Docker local.
- Vercel Hobby est réservé à un usage non commercial : passage à Pro ou migration quand le site servira commercialement (à décider au lot budget).

Comptes à créer : Vercel, Supabase, Sanity, Resend. Pas de compte Medusa Cloud. Pas de compte Oracle tant que le lot 3 n'a pas tranché l'hébergement.

## Assets
- Textes de la promesse, des 5 scénarios et de la méthode : à écrire au lot 0 (L0-2).

## Ce qui manque à la stack (à prévoir)
1. La prise de rendez-vous n'est pas sur cette vitrine. Elle se fait sur le site de l'agence (décision du 2026-12-03).
2. La mesure : Vercel Web Analytics en Hobby compte les pages vues, pas les événements. Les prospects sont comptés par n8n dans Supabase.
3. Un seul point de panne : les 4 automatisations tiennent sur un seul serveur gratuit. Workflows exportés dans le dépôt, dernière exécution visible dans les coulisses.
4. Pas de CRM : les prospects vont dans une table Supabase.
5. Anti-spam : un champ piège et une limite par adresse IP dans Next.js.

## Pour plus tard
Voir `parking.md`.
