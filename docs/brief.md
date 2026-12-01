# Brief

<!-- 1 page. Reporté depuis la Page de cadrage du 1er décembre 2026 (onglet Vitrine Decode).
     Pas encore gelé : il le sera quand « BRIEF VALIDÉ » sera écrit et daté dans decisions.md. -->

| | |
|---|---|
| Commanditaire | Decode (vitrine de l'agence) |
| Validation | La propriétaire du projet à la fin de chaque lot, puis le tuteur à la V1 |
| Échéance | V1 le vendredi 22 janvier 2027. Fin le vendredi 19 février 2027, marge comprise. Compter 2 à 3 jours par semaine |

## Problème et cible
Un prospect lit une liste de technos sans voir ce qu'elles font pour son métier.
Nature du site : une vitrine et une démo technique. La vente se fait par le site de l'agence ; la vitrine sera peut-être achetée ensuite.
Cible : dirigeants de PME, responsables marketing ou opérations, sur téléphone ou ordinateur, sans connaissance technique.
Promesse : « Votre problème, réglé sous vos yeux. Puis les coulisses : les outils que nous utilisons vraiment. »

## Succès mesurable
Des rendez-vous de 30 minutes pris.
Test avant mise en ligne : 3 personnes extérieures jouent un scénario sans aide en moins de 3 minutes, puis trouvent le bouton de rendez-vous.

## MVP
**Dedans** (5 au maximum)
- 5 scénarios Club Ligne avec leurs coulisses (réserver, acheter, prospect entrant, rapport du lundi, modifier son site seul)
- La méthode en 4 étapes et la page stack (une fiche par techno non branchée)
- Le CTA « Réserver 30 minutes », avec des créneaux faits maison (Supabase et n8n, lot 3)
- Éventuellement un cas client anonymisé (ou rien) : aucun client n'est cité

**Dehors**
- Les offres et les prix d'appel : Decode ne vend rien pour l'instant
- Un cas client nommé
- Le prêt de chaussures
- Le calculateur de temps perdu
- Un vrai paiement
- Brancher les 16 technos qui restent en fiche

## Techno
7 technos branchées pour de vrai : Next.js, Medusa (sur Medusa Cloud), Sanity, Resend, n8n, Supabase, Docker. Hébergement sur Vercel Hobby.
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
| n8n | Les 4 automatisations (rappel J-1, alerte stock bas, prospect entrant, rapport du lundi) et la prise de rendez-vous faite maison | 3 |
| Docker | Fait tourner n8n sur un serveur Oracle Always Free, docker-compose versionné dans le dépôt | 3 |

En fiche seulement (page stack, lot 4) : Webflow, Payload, Strapi, Shopify, Squarespace, Vendure, Make, Zapier, Power Automate, HubSpot, Twenty, Airtable, Pennylane, Neon, Metabase, Cloudflare.

## Budget et comptes
29 $ par mois : Medusa Cloud (offre Develop). Tout le reste en gratuit.
- Supabase gratuit : le projet se met en pause après 7 jours sans activité.
- Resend gratuit : 3 000 e-mails par mois, 100 par jour.
- Oracle Always Free pour Docker et n8n : Oracle peut arrêter une machine jugée inactive. Plan B : n8n en Docker en local pour une démo, ou n8n Cloud (payant), à acter par une décision datée.
- Vercel Hobby est réservé à un usage non commercial : passage à Pro ou migration quand le site servira commercialement (à décider au lot budget).

Comptes à créer au lot 0 : Vercel, Supabase, Medusa Cloud, Sanity, Resend (avec domaine vérifié), Oracle.

## Assets
- Textes de la promesse, des 5 scénarios, de la méthode et, si on le garde, du cas anonymisé : à écrire au lot 0 (L0-2).

## Ce qui manque à la stack (à prévoir)
1. La prise de rendez-vous : aucun outil de la stack ne gère un agenda tout fait. Décidé le 1/12 : créneaux faits maison avec Supabase et n8n, au lot 3.
2. La mesure : Vercel Web Analytics en Hobby compte les pages vues, pas les événements. Rendez-vous et prospects sont comptés par n8n dans Supabase.
3. Un seul point de panne : les 4 automatisations tiennent sur un seul serveur gratuit. Workflows exportés dans le dépôt, dernière exécution visible dans les coulisses.
4. Pas de CRM : les prospects vont dans une table Supabase.
5. Anti-spam : un champ piège et une limite par adresse IP dans Next.js.

## Questions ouvertes
1. Le cas client : on le garde anonymisé, ou on le retire de la V1 ? À trancher avant le 11 décembre.

## Pour plus tard
Voir `parking.md`.
