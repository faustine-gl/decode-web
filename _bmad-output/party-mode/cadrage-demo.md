# Cadrage démo — 27 nov 2026, soir

Historique. Depuis le 1er décembre 2026, le cadre en cours est `docs/brief.md`, et les décisions datées sont dans `docs/decisions.md`. Ce texte décrit le film Club Ligne tel qu’il était le 27 novembre.

Démo pour Decode Pro. Un client doit comprendre quelle techno tourne, dans quel module, pourquoi celle-là, et dans quel autre cas on prendrait autre chose.

Un seul moteur, plusieurs habits. Cette version ne construit qu’un habit. La forme des données prévoit les autres.

## Le film

Le tuteur s’appelle Marc-André. La personne qu’on suit s’appelle Léa.

Club Ligne. Course, CrossFit et Hyrox, une seule liste de séances. Léa réserve une séance. Une paire est mise de côté. Après le cours, elle la rend, ou elle la garde. Si elle la garde, le prix du prêt est retiré du prix de la paire.

La boutique est en plus du film. Essayer une paire l’attache à un cours. L’acheter en l’état est l’autre geste : pas de carte, on la récupère à l’accueil. Le prix en cobalt est le prix d’une paire déjà portée. C’est le prix de cette paire, pas une promo.

Venir sans paire ne fait pas partie du film. Une réservation met une paire de côté.

Pas d’abonnement, pas de planning éditable, pas de fiche coach, pas de newsletter, pas de rappel programmé, pas de parcours « mot de passe oublié ».

## L’arrivée et les coulisses

L’arrivée propose un choix de thématique. Seule Ligne s’ouvre. Une autre porte n’existe que lorsque le même geste est prêt.

Les coulisses s’ouvrent une fois entré. Ouvertes, elles disent le module de la page, l’outil, pourquoi celui-là, et l’outil qu’on prendrait dans un autre cas. Elles peuvent changer l’habit. Fermées, il ne reste que Léa. Un visiteur seul doit les trouver.

Changer d’habit, c’est changer les mots et les photos. Le moteur ne bouge pas. C’est un effet discret, hors du chemin de Léa.

## Le dessin

Il vient du prototype sur `http://127.0.0.1:8765/`. Photo de la salle, fond clair, encre, cobalt sur l’action et sur le prix d’une paire déjà portée, Barlow pour le nom et les heures, cours dans une colonne de téléphone, coulisses en une ligne sous le menu.

Ce dessin se pose sur les écrans du film et sur la boutique. Il ne les remplace pas.

Le code dans `web/` répète déjà le film, sans compte et sans boutique. On n’y ajoute rien tant que les maquettes de ce cadrage n’ont pas le oui.

## Pas encore cadré pour Ligne

Le compte membre se marque dans Supabase, avant la démo. L'accueil ne montre que le prêt qui attend après le cours. Les prix du rayon sont posés. La liste des cours montre seulement le prix de la séance. Sur le formulaire, chaque paire affiche son prix. Le prêt et le prix pour garder apparaissent dans mes séances, après la réservation. Il reste le chemin de la première visite, écran par écran.

## Le compte

Essai et membre passent par le même formulaire. La première fois, Léa pose un mot de passe. La fois d’après, elle se connecte. Un compte marqué membre a le tarif membre. Un compte nouveau a le tarif essai. L’e-mail seul ne suffit plus. L’accueil ne voit pas le mot de passe, et il ne marque pas le membre.

La séance est à 25 € en essai, 15 € en membre, sur chaque séance affichée. Le prêt est à 12 €, pour chaque paire. Chaque paire a un seul prix, affiché tel quel. Le cobalt dit qu’elle est déjà portée. Il n’y a pas de prix barré à côté.

Route 42 neuve, 160 €, la garder coûte 148 €. Route 42 déjà portée, 128 €, la garder coûte 116 €. Route 43 neuve, 160 €, la garder coûte 148 €. Force 42 neuve, 180 €, la garder coûte 168 €. L’acheter en l’état coûte le prix de cette paire. Garder coûte toujours 12 € de moins. Train et Hyrox ne sont pas dans cette démo.

## Qui fait quoi

| Techno | Son travail | La phrase | L’autre, si le travail change |
|---|---|---|---|
| Next.js, React, TypeScript | Les pages. Réserver, rendre et garder laissent une trace | Le site prend le cours | Webflow ou Squarespace, si le club n’était qu’une page |
| Medusa | La chaussure : prêt, retour, vente. Pas le cours | Medusa tient la chaussure | Shopify, si on achetait la paire sans prêt |
| Supabase | Le placard, et les identifiants. Les cours d’un côté, les chaussures de l’autre. Pas deux bases | Supabase est le placard, et il sait qui est Léa | Neon, quand on ne veut pas de compte |
| Sanity | Les mots et les photos. Changer d’habit, c’est changer ce paquet | Sanity tient les mots et les photos. Rien d’autre | Les mettre dans Supabase, si on ne veut pas de studio à part |
| n8n | Il voit que le statut change | n8n voit le changement | Make ou Zapier, dans un cloud à part |
| Resend | Il porte le message. Il ne choisit pas le moment | Resend porte le message | Un outil de clients, si on gérait une liste |
| Docker | Il démarre Medusa et n8n, côte à côte | Docker fait tourner Medusa et n8n. Rien d’autre | Les installer à la main |
| Vercel | Il montre le site sur internet | Vercel montre le site. Rien d’autre | Cloudflare, pour le même site |

## Quatre backoffices

- Sanity : les mots et les photos.
- L’admin Medusa : les chaussures, le prêt, la vente.
- L’accueil dans le site : noter que Léa rend ou qu’elle garde.
- Supabase : les identifiants. On n’en reconstruit pas un dans le site.

## Ce qui ne tourne pas encore

Docker n’est pas installé. Medusa, n8n et Supabase attendent. Le fichier derrière `orders` fait le geste en attendant. Les mots sont encore dans `web/src/content/habit.ts`. Le site tourne sur la machine. Vercel n’est branché que lorsque quelqu’un d’autre doit l’ouvrir.

Les coulisses disent cette attente. Elles ne prétendent pas que l’outil tourne.

## Montré, pas installé

Shopify, Squarespace, Vendure, Webflow, Payload, Strapi, Make, Zapier, Power Automate, HubSpot, Twenty, Airtable, Pennylane, Neon, Metabase, Cloudflare.

## Lots

On ne code pas le lot suivant tant que le lot en cours n’a pas le oui. `web/` ne bouge pas avant le lot 4.

### Maintenant, les maquettes

Le dessin de départ est le prototype sur `http://127.0.0.1:8765/`. On le recadre. On ne repart pas d’une page blanche.

1. **Le film.** Arrivée avec un choix de thématique, seule Ligne s’ouvre. Cours dans la colonne téléphone. Fiche avec e-mail, mot de passe et une paire obligatoire. Mes séances : rendre, garder, annuler avant le cours. L’accueil note rendre ou garder, il n’annule pas à sa place. On retire « venir sans paire ».
2. **La boutique.** Grille, prix cobalt seulement si la paire est déjà portée. Essayer l’attache à un cours. Acheter en l’état, sans carte, récupération à l’accueil.
3. **Les coulisses.** La ligne sous le menu, ouverte puis refermée. Le texte dit l’outil de la page, pourquoi, et l’autre choix. On peut changer l’habit. Fermées, il ne reste que Léa.
4. **Le oui.** Relecture des trois lots. unslop et avoid-ai-design sur ces écrans. Mobbin seulement comme inspiration.

### Après le oui, le code

5. **Les écrans du film et de la boutique**, encore derrière `orders`. Le compte est déjà dans le formulaire, le mot de passe peut être une coquille tant que Supabase n’est pas là.
6. **Supabase.** Le placard et le vrai mot de passe. Les cours d’un côté, l’identité de l’autre.
7. **Medusa.** La chaussure quitte `orders`. Docker le démarre.
8. **Sanity.** Les mots et les photos quittent `habit.ts`.
9. **n8n et Resend.** Un message quand le statut change. Docker démarre n8n à côté de Medusa.
10. **Vercel.** Le site quitte la machine.
