---
status: draft
updated: 2026-11-27
---

# Architecture — trois couches

Le code dans `web/` répète le film. Il n’est pas la référence visuelle, et on ne l’étend pas avant le oui sur les maquettes.

## 1. Habit

Le contenu du club : nom, pratiques, verbes, textes, prix affichés, photos plus tard.

Aujourd’hui un seul habit : Ligne, course, CrossFit, Hyrox.

Un autre sujet plus tard remplace cette couche. Le reste ne change pas.

## 2. Moteur

Quatre objets.

- Séance : pratique, heure, durée, places, prix essai, prix membre.
- Paire : modèle, pointure, prix du prêt, prix d’achat.
- Réservation : personne, e-mail, séance, paire, prix figés au moment de la réservation, statut.
- Décision : réservée, annulée, rendue, gardée.

Une seule porte, `orders`. Les écrans n’appellent qu’elle.

Statuts qui occupent une place et une paire : réservée. Annulée, rendue et gardée libèrent la place. Gardée retire la paire du stock.

La décision n’est possible qu’après la fin de la séance. L’annulation n’est possible qu’avant le début.

Plus tard, Medusa prend les chaussures derrière cette porte. Une seule base PostgreSQL, Supabase, qui tient aussi les identifiants. Pas une deuxième base pour les cours. Pas Neon.

## 3. Écrans

Elles lisent l’habit et appellent `orders`.

- Arrivée : choix de thématique, seule Ligne s’ouvre
- Séances
- Fiche d’une séance, avec une paire mise de côté
- Mes séances
- Accueil
- Boutique, en plus du film : essayer l’attache à un cours, acheter en l’état se récupère à l’accueil

## 4. Coulisses

Une couche au-dessus, coupée par défaut, retrouvable une fois entré dans le club. Elle nomme le module de la page, l’outil, pourquoi celui-là, et l’outil qu’on prendrait dans un autre cas. Ouverte, elle peut changer l’habit. Elle ne crée pas d’autres objets.

## Outils

Next.js, React, TypeScript, Node.js, Medusa, Supabase, Vercel, Docker, Resend, n8n, Sanity.

n8n réagit au changement de statut et envoie le message via Resend.

## Hors de cette architecture

Encaissement bancaire. Les autres outils de la liste Decode sont des phrases dans les coulisses, pas des services installés.
