# Textes — lot 0

Brouillon du 1er décembre 2026. Ils vont dans les maquettes quand une ligne `TEXTES VALIDÉS` est dans `docs/decisions.md`. Aucun prix, aucune offre, aucun client nommé.

## Promesse

Titre : Votre problème, réglé sous vos yeux.

Sous-titre : Puis les coulisses : les outils que nous utilisons vraiment.

Bouton principal : Réserver 30 minutes.

Bouton secondaire : Voir la démo.

Ce qui suit le bouton principal :

1. Vous choisissez un créneau de 30 minutes.
2. Vous recevez la confirmation.
3. On regarde votre problème, pas une liste d’outils.

## Les 5 scénarios

### 1. Réserver une séance

Douleur : « Je gère mes réservations à la main. »

Ce que vit le prospect : Dans Club Ligne, il réserve une séance. Il reçoit l’e-mail de confirmation. La veille, un rappel part.

Coulisses : Next.js montre la séance. Supabase garde la réservation. Resend envoie la confirmation. n8n envoie le rappel.

### 2. Acheter à la boutique

Douleur : « Je veux vendre en ligne sans passer par une place de marché. »

Ce que vit le prospect : Il choisit une paire et une pointure, puis il commande. Il reçoit la confirmation. Le paiement est fictif : c’est une démo.

Coulisses : Medusa tient la chaussure, la pointure et le stock. Resend envoie la confirmation. n8n prévient quand le stock baisse.

### 3. Un prospect qui ne se perd plus

Douleur : « Je perds des contacts. »

Ce que vit le prospect : Il écrit à Decode. Il reçoit un accusé tout de suite. Decode reçoit l’alerte.

Coulisses : Next.js prend le message. n8n le range dans Supabase et demande à Resend d’envoyer l’accusé et l’alerte.

### 4. Le rapport du lundi

Douleur : « Je ne vois pas mes chiffres. »

Ce que vit le prospect : Le lundi à 8 h, il reçoit les réservations, les ventes et les messages de la semaine.

Coulisses : n8n tourne sur Docker. Il lit Supabase et Medusa, puis Resend porte le message.

### 5. Modifier son site seul

Douleur : « Je dépends de quelqu’un pour changer une phrase. »

Ce que vit le prospect : Il change un texte ou une photo du club. Le site suit, sans développeur.

Coulisses : Sanity tient les mots et les photos. Next.js les affiche.

## La méthode

1. Le problème. On le dit avec vos mots, pas avec une liste d’outils.
2. La démo. Vous le voyez réglé, sur un métier concret.
3. Les coulisses. Vous voyez les outils vraiment branchés, et pourquoi ceux-là.
4. 30 minutes. On regarde ce que ça donnerait chez vous.
