---
status: draft
stepsCompleted: [requirements, epics, stories]
inputDocuments:
  - _bmad-output/party-mode/cadrage-demo.md
  - _bmad-output/planning/prd.md
  - _bmad-output/planning/architecture.md
  - _bmad-output/planning/maquettes/index.html
---

# Club Ligne — découpage en epics

Brouillon aligné sur la party du 27 nov. Le tri de fin d’après-midi est dans le cadrage. Les epics 1 à 6 restent le film. La boutique s’ajoute, elle n’a pas encore d’epic. On ne code pas tant que les maquettes du mix n’ont pas le oui. Le code dans `web/` reste la répétition déjà écrite.

## Exigences

### Fonctionnelles

- FR1 Voir les séances à venir : pratique, titre, date, prix d’essai, places.
- FR2 Une séance complète est visible et ne se réserve pas.
- FR3 Réserver avec prénom, e-mail, pointure et une paire libre.
- FR4 Un compte marqué membre a le prix membre. Un compte nouveau a le prix essai. L’identifiant est l’e-mail plus un mot de passe, tenus par Supabase. Pas de parcours « mot de passe oublié ».
- FR5 Avant de réserver, voir le prix du prêt et le prix si on garde (achat moins prêt).
- FR6 Retrouver ses réservations avec l’e-mail.
- FR7 Annuler une réservation tant que la séance n’a pas commencé.
- FR8 Après la séance, rendre la paire, ou la garder au prix déduit.
- FR9 L’accueil voit les réservations et note la même décision.
- FR10 Le nom du club, les pratiques et les verbes viennent de l’habit.

### Non fonctionnelles

- NFR1 Une seule porte `orders` pour les écrans.
- NFR2 Une seule base le jour où Medusa arrive. Pas de deuxième base pour les dates.
- NFR3 Les textes de l’interface sont en français.
- NFR4 Chaque geste a un test du geste et de son inverse.

### Hors version

Pas d’abonnement, pas de planning éditable, pas de carte bancaire, pas de deuxième habit, pas d’e-mail de rappel.

### Couverture

| Exigence | Epic |
|---|---|
| FR1 FR2 | 1 |
| FR3 FR4 FR5 | 2 |
| FR6 FR7 | 3 |
| FR8 | 4 |
| FR9 | 4 |
| FR10 | 5 |

## Liste

1. Voir les séances du club.
2. Réserver une séance et une paire.
3. Retrouver et annuler.
4. Rendre ou garder, y compris depuis l’accueil.
5. Changer d’habit sans changer le moteur.
6. Ouvrir les coulisses, puis les refermer.

L’epic 5 se construit en premier dans le code, parce que les autres en dépendent. Pour la personne qui visite, l’ordre ressenti est le club, puis 1, 2, 3, 4, et les coulisses quand elle les demande. Une deuxième porte n’existe que lorsque le même geste est prêt.

## Epic 1 : Voir les séances du club

La personne comprend le club et choisit une séance encore ouverte.

### Story 1.1 : La liste des séances à venir

En tant que visiteur, je veux voir les prochaines séances, afin de choisir où venir.

**Given** des séances passées et à venir  
**When** j’ouvre les séances  
**Then** je ne vois que celles à venir, avec pratique, titre, date, prix d’essai et places  
**And** une séance sans place restante est marquée complète

### Story 1.2 : La séance complète ne s’ouvre pas à la réservation

**Given** une séance complète  
**When** j’ouvre sa fiche  
**Then** je vois qu’elle est complète et je ne peux pas envoyer une réservation

## Epic 2 : Réserver une séance et une paire

La personne repart avec une place et une paire mises de côté, au bon prix.

### Story 2.1 : Choisir une pointure et une paire libre

**Given** une séance ouverte  
**When** je choisis une pointure  
**Then** je ne vois que les paires libres de cette pointure, avec le prix du prêt et le prix si je garde  
**And** s’il n’y en a plus, je vois l’erreur et je ne peux pas réserver

### Story 2.2 : Réserver en essai ou en membre

**Given** une paire libre  
**When** j’envoie prénom, e-mail et paire  
**Then** la réservation existe, la place et la paire sont prises  
**And** un e-mail connu paie le prix membre, un e-mail inconnu le prix essai  
**And** un e-mail invalide ou un prénom vide ne crée rien

## Epic 3 : Retrouver et annuler

La personne revoit ce qu’elle a réservé, et peut changer d’avis avant la séance.

### Story 3.1 : Retrouver par e-mail

**Given** une réservation pour cet e-mail  
**When** je demande mes séances  
**Then** je la vois  
**And** un e-mail sans réservation voit l’état vide

### Story 3.2 : Annuler avant la séance

**Given** une réservation à venir  
**When** j’annule  
**Then** elle disparaît de mes séances, la place et la paire redeviennent libres  
**And** une séance déjà commencée ne propose pas l’annulation

## Epic 4 : Rendre ou garder

Après la séance, la paire revient ou elle est achetée. L’accueil fait le même geste.

### Story 4.1 : La décision attend la fin de la séance

**Given** une réservation dont la séance n’est pas finie  
**When** je regarde mes séances ou l’accueil  
**Then** rendre et garder ne sont pas proposés

### Story 4.2 : Garder déduit le prêt

**Given** une séance finie, paire encore réservée  
**When** je garde  
**Then** le statut est gardée et le prix affiché est l’achat moins le prêt  
**And** la paire ne peut plus être réservée

### Story 4.3 : Rendre est l’inverse

**Given** la même situation  
**When** je rends  
**Then** le statut est rendue, aucun achat n’est enregistré, la paire redevient libre

### Story 4.4 : L’accueil note la même décision

**Given** une séance finie encore réservée  
**When** l’accueil choisit rendre ou garder  
**Then** le résultat est le même que dans mes séances

## Epic 5 : Changer d’habit sans changer le moteur

Le club affiché est un contenu. Le moteur ne connaît pas « Ligne » en dur.

### Story 5.1 : Les écrans lisent l’habit

**Given** un habit avec un nom, des pratiques et une phrase  
**When** j’ouvre les quatre écrans  
**Then** ce nom et cette phrase viennent de l’habit  
**And** les objets séance, paire, réservation et décision ne contiennent pas le nom du club

## Epic 6 : Ouvrir les coulisses, puis les refermer

Un visiteur seul trouve la couche. Ouverte, elle explique le module de la page et peut changer le décor. Fermée, l’histoire reste.

### Story 6.1 : Trouver les coulisses sans accompagnement

**Given** une première visite  
**When** la personne arrive  
**Then** elle peut entrer dans le club ou ouvrir les coulisses  
**And** son choix reste sur son appareil

### Story 6.2 : Le voile explique la page, puis s’en va

**Given** les coulisses ouvertes sur une page  
**When** elle les referme  
**Then** le club reprend, sans le texte des outils  
**And** elle peut les rouvrir depuis le même bouton

## Ordre

1. Maquettes du club et du voile.
2. Ton oui.
3. Ensuite le code : l’habit, puis le club, puis les coulisses.
4. Medusa, Supabase, n8n, Resend et Sanity se branchent sur les portes prévues. Pas avant les maquettes.
