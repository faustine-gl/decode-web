# Lots

<!-- Le lot 0 est toujours « maquettes et specs ». Un lot se termine par le oui de la propriétaire du projet (« LOT N FINI » dans decisions.md).
     Pas de lot suivant tant que le précédent n'est pas fini.
     Reporté depuis la Page de cadrage du 1er décembre 2026, mis à jour le même jour (vitrine et démo technique : pas d'offres ; rendez-vous faits maison au lot 3). -->

Une story = un sous-agent = une branche `story/LN-XX-nom` partant de `main` = une PR. 2 PR ouvertes au maximum. Les stories sans dépendance partent en parallèle.

## Calendrier

| Lot | Dates | Jalon |
|---|---|---|
| 0 Maquettes et specs | 2 au 11 déc. 2026 | Oui de la propriétaire du projet sur maquettes et specs |
| 1 Socle | 14 au 23 déc. 2026 | Réserver pour de vrai |
| Pause | 24 déc. 2026 au 3 janv. 2027 | Vacances de Noël |
| 2 V1 présentable | 4 au 22 janv. 2027 | V1, relue par le tuteur |
| 3 Automatisations n8n | 25 janv. au 5 févr. 2027 | 4 workflows tournent seuls. L'hébergement de n8n se décide ici |
| 4 Contenu et stack | 8 au 12 févr. 2027 | Test des 3 personnes |
| Marge | 15 au 19 févr. 2027 | Fin le vendredi 19 février |

- V1 le 22 janvier. Le 15 janvier n'est possible que si le lot 0 est validé le 9 décembre et si les comptes existent avant Noël. Ce n'est pas promis.
- Le goulot, c'est le temps de la propriétaire du projet : décider, créer les comptes, relire. Compter 2 à 3 jours par semaine.
- 2026-12-07 : le socle (jetons, Supabase, accueil hero A, page salle) commence avant la validation complète du lot 0. Palette provisoire. Le voile des coulisses et la palette finale attendent un passage Figma de Claude.
- 2026-12-08 : maquettes validées. Construction selon `docs/brief-construction-lot1.md`. Le voile reste hors lot. Les prix hors Rase, le thème des pages autres que l'accueil et le plan de salle, et la FAQ des formules attendent Faustine. L'accueil et le plan de salle sont les deux premiers écrans construits.
- 2026-12-09 : planning, salle, mes séances et connexion, en Labo via `themesParRoute`. Formules, boutique, fiche et panier restent en attente.
- Du 14 au 18 décembre 2026, Faustine est en semaine d'école. L'agent travaille. Elle relit après.

## Lot 0 — Maquettes et specs
- Objectif : tout est décidé et dessiné avant la première ligne de code
- Périmètre : voir « Maquettes à produire » ci-dessous, en mobile et en ordinateur
- Fini quand : `BRIEF VALIDÉ` est écrit, les maquettes du lot 0 sont refaites dans Figma et validées (cible 9-11 déc. 2026), les comptes de L0-7 existent, et les stories des lots 1 et 2 sont prêtes. On n'écrit pas `MAQUETTES LOT 0 VALIDÉES`.
- Dates : 2 au 11 déc. 2026
- Stories : L0-1 à L0-7 (`docs/stories/`)
- Statut : à faire

| Story | Fini quand | Dépend de |
|---|---|---|
| L0-1 Brief d'une page | `BRIEF VALIDÉ` daté dans decisions.md | — |
| L0-2 Textes : promesse, 5 scénarios, méthode | Relus et validés par la propriétaire du projet | L0-1 |
| L0-3 Architecture : flux des 7 technos, tables Supabase (dont les créneaux), 4 workflows n8n et la prise de rendez-vous | Chaque écran sait d'où vient sa donnée (`docs/architecture.md`) | L0-1 |
| L0-4 Maquettes des pages agence | Retirées le 2026-12-03 : ces pages sont le site de l'agence | L0-2 |
| L0-5 Maquettes de la démo Club Ligne | Réservation, boutique, scénario Sanity | L0-3 |
| L0-6 Maquettes des coulisses et des e-mails | Chaque scénario a sa vue coulisses | L0-3 |
| L0-7 Comptes et stories des lots 1 et 2 | Vercel, Supabase, Sanity, Resend. Pas de Medusa Cloud. Hébergement n8n : à trancher au lot 3 | L0-5, L0-6 |

### Maquettes à produire
| Zone | Écrans |
|---|---|
| Agence | Accueil (promesse, 5 scénarios, voir la démo), méthode en 3 étapes, page stack et fiche techno, contact |
| Démo Club Ligne | Page de salle, planning, réservation avec ou sans paire, mes séances et annulation, boutique, fiche chaussure et pointure, panier, confirmation de commande, avant et après Sanity |
| Coulisses | Panneau fermé et ouvert, journal en direct, carte d'une techno avec sa donnée réelle, exécution n8n étape par étape, schéma des flux, chiffres de la semaine |
| E-mails | Confirmation de réservation, rappel J-1, confirmation de commande, alerte stock bas, accusé de contact, alerte prospect, rapport du lundi. Confirmation et rappel de rendez-vous : supprimés le 2026-12-04 |
| États | Vide, chargement, erreur, service en pause (Supabase ou n8n) |

## Lot 1 — Socle et scénario 1
- Objectif : on réserve une séance pour de vrai, et les coulisses le montrent
- Périmètre : app Next.js sur Vercel, Supabase, réservation, e-mail Resend, journal des coulisses
- Fini quand : sur téléphone, réserver envoie l'e-mail en moins d'une minute et ajoute la ligne aux coulisses. Annuler la retire
- Dates : le socle démarre le 7 décembre 2026. La suite du lot reste au 14-23 décembre. Du 14 au 18, Faustine est en semaine d'école : l'agent travaille, elle relit après.
- Ordre : L1-0 jetons, puis app + Supabase + auth (compte démo), puis accueil et page salle. Medusa reste au lot 2. n8n reste au lot 3.
- Stories : L1-0 à L1-7 (`docs/stories/`)
- Statut : à faire. On ne code pas ce socle tant que Grok ne l'a pas demandé.

| Story | Fini quand | Dépend de |
|---|---|---|
| L1-0 Jetons dans un seul fichier | Barlow, Barlow Condensed, JetBrains Mono et la palette provisoire sont dans un fichier interchangeable | — |
| L1-1 App Next.js sur Vercel | L'adresse Vercel répond, chaque PR a sa prévisualisation | L1-0 |
| L1-2 Supabase, Auth e-mail et mot de passe, compte démo | Inscription, connexion et « Essayer avec un compte démo » marchent. Se déconnecter ferme la session | L1-1 |
| L1-6 Accueil, hero A | Le hero A du fichier Figma s'affiche, ordinateur et téléphone | L1-0, L1-1 |
| L1-7 Page salle | Photo immersive et liste : heure, coach, niveau, places, Réserver | L1-0, L1-6 |
| L1-3 Planning, réserver et annuler | Réserver ajoute la ligne, annuler la retire | L1-2, L1-7 |
| L1-4 E-mail de confirmation (Resend) | Reçu en moins d'une minute, depuis le domaine de test Resend, vers une adresse vérifiée | L1-3 |
| L1-5 Coulisses : journal en direct | La réservation y apparaît en moins de 3 secondes. Le dessin final du voile attend Claude | L1-3 |

## Lot 2 — V1 présentable
- Objectif : un visiteur comprend ce que fait Decode, joue 2 scénarios et peut écrire via le formulaire de contact
- Fini quand : scénarios 1 et 2, pages agence et formulaire de contact en ligne. Oui de la propriétaire du projet, puis relecture du tuteur
- Dates : 4 au 22 janv. 2027
- Stories (à détailler par /lot-suivant) : L2-1 Medusa en Docker local et catalogue. Pas de Medusa Cloud, pas de 29 $. L'hébergement de production se décide dans ce lot · L2-2 Fiche, panier et commande (paiement fictif) · L2-3 E-mail de commande · L2-4 Contenus agence dans Sanity : retiré le 2026-12-03, c'est le site de l'agence · L2-5 Formulaire de contact : retiré le 2026-12-03, c'est le site de l'agence · L2-6 Coulisses du scénario 2 · L2-7 Recette V1
- Statut : à faire

## Lot 3 — Automatisations n8n
- Objectif : les scénarios 3 et 4 tournent seuls, le rappel et l'alerte complètent les scénarios 1 et 2
- Fini quand : les 4 workflows tournent une semaine sans intervention, chacun montre sa dernière exécution dans les coulisses
- Dates : 25 janv. au 5 févr. 2027
- Stories (à détailler) : L3-1 Hébergement de n8n, à trancher (Oracle a échoué). Docker en développement · L3-2 Rappel J-1 · L3-3 Alerte stock bas · L3-4 Prospect entrant · L3-5 Rapport du lundi · L3-6 Coulisses des scénarios 3 et 4
- L3-7 Prise de rendez-vous faite maison : retirée le 2026-12-03. Le rendez-vous se prend sur le site de l'agence.
- Statut : à faire

## Lot 4 — Contenu, page stack et mise en ligne
- Objectif : le scénario 5 et la page stack sont en ligne, et le test des 3 personnes passe
- Fini quand : 3 personnes jouent un scénario sans aide en moins de 3 minutes. `LOT 4 FINI` est écrit
- Dates : 8 au 12 févr. 2027
- Stories (à détailler) : L4-1 Scénario 5 : modifier le thème dans Sanity · L4-2 Page stack (16 fiches) · L4-3 Finitions · L4-4 Test et mise en ligne
- Statut : à faire
