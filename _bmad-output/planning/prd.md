---
status: draft
updated: 2026-11-27
source: _bmad-output/party-mode/cadrage-demo.md
---

# PRD — Club Ligne

Démo pour Decode Pro. Un club propose course, CrossFit et Hyrox. Une personne réserve une séance, teste une paire, puis la rend ou la garde. Si elle la garde, le prix du prêt est déduit.

Le site de l’agence existe déjà. Ceci est un site à part. Marc-André est le tuteur. Léa est la personne dont on suit l’histoire. Un client peut arriver seul.

L’arrivée montre le club. D’autres décors n’apparaissent que lorsqu’ils font le même geste. Les coulisses sont une couche qu’on ouvre ou qu’on ferme. Ouvertes, elles expliquent le module en cours et peuvent changer le décor. Fermées, il reste l’histoire.

## Pour qui

- Une personne qui vient essayer, sans compte.
- Un membre reconnu par son e-mail. La séance est moins chère.
- Quelqu’un à l’accueil du club, qui note la même décision si elle ne se fait pas dans l’application.

## Ce que la première version fait

1. Montrer les prochaines séances, avec la pratique, l’heure, les places et le prix d’essai.
2. Refuser une séance complète.
3. Réserver avec prénom, e-mail, pointure et une paire encore libre.
4. Afficher le prix de la séance (essai ou membre), le prix du prêt, et le prix si on garde.
5. Retrouver ses séances avec l’e-mail, et annuler tant que la séance n’a pas commencé.
6. Après la séance, rendre ou garder. Garder enregistre l’achat au prix déduit.
7. À l’accueil, voir les réservations et noter rendre ou garder.

La boutique s’ajoute au film, elle ne le remplace pas. Le dessin (photo, cobalt, cours en colonne téléphone, coulisses en une ligne) vient du prototype. Le détail du tri est dans le cadrage, section « Tri du 27 nov, fin d’après-midi ». Le code dans `web/` répète le film. On n’y ajoute rien avant le oui sur les maquettes.

## Ce qu’elle ne fait pas

- Abonnement, planning éditable, fiche coach.
- Mot de passe oublié. Le mot de passe, lui, est dans Supabase : première visite on le crée, ensuite on se connecte.
- Paiement par carte.
- Deuxième club, robe, café.
- Deuxième décor tant qu’il n’est pas jouable avec le même geste.
- Moteur de promos. Le prêt déduit si on garde, et le prix d’une paire déjà portée, sont des prix. Pas des codes.
- Porte qui ne mène nulle part.

## Contrainte

Un seul moteur, plusieurs habits. Cette version ne construit qu’un habit, Ligne. Les écrans lisent l’habit. Ils n’écrivent pas le nom du club dans le fonctionnement.
