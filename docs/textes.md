# Textes

<!-- Story L0-2. Valeurs exactes pour les maquettes (accueil et méthode).
     Club Ligne est un club fictif. Ce site est une vitrine et une démo technique.
     La vente reste sur le site de l'agence. Pas d'offre, pas de prix, pas de client cité.
     « Le prospect » désigne la personne qui visite la vitrine et joue le scénario.
     Statut : proposés. Validés seulement par une ligne dans decisions.md, écrite par la propriétaire. -->

## Promesse

Phrase de l'accueil, reprise telle quelle du brief :

« Votre problème, réglé sous vos yeux. Puis les coulisses : les outils que nous utilisons vraiment. »

Libellé du bouton : Réserver 30 minutes.

Le choix du créneau, la confirmation et l'annulation ne sont pas écrits ici. Ils se construisent au lot 3.

## Scénarios

### 1. Réserver une séance

**Douleur.** Les inscriptions passent par des messages. Le matin du cours, les listes ne disent pas la même chose.

**Ce que vit le prospect.** Il ouvre le planning de Club Ligne, choisit une séance et réserve. Un e-mail confirme la place. S'il annule, la place revient au planning.

**Coulisses.** Supabase enregistre la réservation. Le journal l'affiche. Resend envoie la confirmation, puis le rappel la veille. Annuler retire la ligne.

### 2. Acheter une paire

**Douleur.** Les pointures sont suivies à part. On vend une pointure qui n'est plus là.

**Ce que vit le prospect.** Il choisit une chaussure du club et une pointure, puis commande. Le paiement est fictif : aucun montant n'est débité. Un e-mail confirme la commande.

**Coulisses.** Medusa tient la paire, la pointure, le stock et la commande. Resend envoie la confirmation. n8n envoie l'alerte quand le stock est bas.

### 3. Prospect entrant

**Douleur.** Un inconnu écrit au club. Le message reste dans une boîte, et personne ne sait s'il a été lu.

**Ce que vit le prospect.** Il envoie un message au club, comme le ferait cet inconnu. L'accusé arrive.

**Coulisses.** n8n écrit le message dans Supabase. Resend envoie l'accusé à l'expéditeur et l'alerte au club.

### 4. Rapport du lundi

**Douleur.** Pour revoir la semaine, il faut ouvrir le planning, les ventes et les messages.

**Ce que vit le prospect.** Il ouvre le rapport du lundi, l'e-mail que reçoit le club. Les réservations, les commandes et les messages y sont réunis.

**Coulisses.** n8n lit ces compteurs dans Supabase et prépare le rapport. Resend l'envoie. Les coulisses gardent la dernière exécution.

### 5. Modifier son site seul

**Douleur.** Changer une phrase ou une photo demande quelqu'un qui ouvre le code. Le site attend.

**Ce que vit le prospect.** Il modifie un texte ou une photo du club, enregistre, et compare la page avant et après.

**Coulisses.** Sanity garde ce texte et cette photo. La page les affiche. Le changement ne passe pas par le code.

## Méthode

Quatre étapes. On commence par la tâche, pas par les outils.

### 1. Nommer le problème

On formule la tâche qui coince, avec les mots du métier. Le nom de l'outil vient après.

### 2. La faire devant vous

Vous la faites vous-même dans Club Ligne, un club fictif. Vous voyez qu'elle est réglée, parce que vous venez de la faire.

### 3. Ouvrir les coulisses

On montre chaque outil qui a écrit une donnée dans ce geste, et la donnée elle-même.

### 4. En parler 30 minutes

Si la tâche est la vôtre, réservez 30 minutes. On la compare à votre cas.

Libellé du bouton : Réserver 30 minutes.

## Hors du site

Ces lignes ne s'affichent pas. Elles disent ce qui a été proposé puis refusé, et pourquoi.

- Offres, prix, « à partir de » : Decode ne vend rien sur cette vitrine. Décision du 1er décembre 2026.
- Cas client, nom, chiffre de résultat : aucun client n'est cité. Décision du même jour.
- Prêt de chaussures : au parking, pas dans le scénario Acheter.
- Power Automate dans un scénario : n8n fait le travail. Power Automate reste une fiche, plus tard.
- Créneaux, confirmation et annulation du rendez-vous : lot 3, pas cette story.
- Film du 27 novembre (prêt, prix, Léa) : le brief du 1er décembre ne le reprend pas.
- Durée affichée (« en une minute », « en trois minutes ») : ces délais sont des tests internes, pas une phrase du site.
