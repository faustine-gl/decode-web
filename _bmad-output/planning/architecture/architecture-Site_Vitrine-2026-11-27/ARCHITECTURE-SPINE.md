---
name: Club Ligne
type: architecture-spine
purpose: build-substrate
altitude: feature
paradigm: Noyau et modules configurés par l'habit
scope: Démo réutilisable. Ligne est le premier thème. Le moteur ne connaît pas son nom.
status: final
created: 2026-11-27
updated: 2026-11-27
binds: []
sources:
  - _bmad-output/party-mode/cadrage-demo.md
companions: []
---

# Architecture — noyau et modules

Un site. Plusieurs thèmes. Chaque thème est un paquet : les mots, les photos, et les modules allumés. Le code ne cite pas le nom du thème.

```mermaid
flowchart LR
  habit[Habit]
  pages[Pages]
  account[Compte]
  slot[Créneau]
  sale[Vente]
  habit --> pages
  pages --> account
  pages --> slot
  pages --> sale
  sale --> slot
```

La vente peut être absente. Le créneau, non. La vente dépend du créneau. Le créneau ne dépend pas de la vente.

## Invariants

### AD-1 — L'habit porte les mots et les boutons

- **Binds:** all
- **Prevents:** un thème écrit dans le code, du genre « si c'est Ligne, montrer la vente »
- **Rule:** le moteur lit un schéma fermé, le même dans `habit.ts` et plus tard dans Sanity. Champs : `nom` ; `textes`, dictionnaire de chaînes ; `photos`, dictionnaire d'adresses ; `nomCreneau` et `nomObjet`, libellés affichés, jamais des clés ni des bouts d'adresse ; `modules`, avec `creneau` toujours allumé et `vente` allumé ou éteint. Les prises sont exactement `compte`, `creneau`, `vente`. Rien d'autre ne passe. Le moteur ne teste pas le nom du thème.

### AD-2 — Le noyau réserve un créneau sans la vente

- **Binds:** all
- **Prevents:** un thème sans vente qui ne peut plus finir une réservation
- **Rule:** les pages, le compte et le créneau suffisent. Un thème dont la vente est éteinte réserve un créneau jusqu'au bout. Il n'affiche ni objet, ni rendre, ni garder. Le compte existe avant de réserver. La réservation stocke `compteId`, pas l'e-mail. L'e-mail et le mot de passe restent sur le compte. Qui marque un compte membre n'est pas une règle de ce document.

### AD-3 — La vente est un module du thème

- **Binds:** all
- **Prevents:** rendre ou garder imposés à tous les thèmes, ou une vente qui ne sait plus calculer le prix
- **Rule:** si la vente est allumée, un objet est mis de côté pour le créneau. À cet instant, la vente copie `prixObjetCentimes` et `prixPretCentimes`. Garder soustrait ces deux copies. Le créneau ne porte pas de prix. L'habit ne porte pas de prix. Rendre n'utilise pas les prix. L'achat immédiat de cet objet, sans créneau, fait partie de ce module. Pas de carte. Si la vente est éteinte, ces gestes n'existent pas.

### AD-4 — Trois propriétaires, pas deux placards

- **Binds:** all
- **Prevents:** le créneau rangé dans l'outil de vente, ou les mots rangés dans la base des comptes, ou une deuxième base
- **Rule:** l'habit possède les mots, les photos et les boutons. Supabase possède les créneaux, les comptes et les mots de passe, une seule base. Medusa possède l'objet et la vente, et seulement ça. Le corps du créneau n'entre pas dans Medusa. La vente porte une seule clé partagée, `reservationId`, opaque : pas de compte, pas d'horaire, pas de statut. L'achat immédiat a cette clé vide. Le créneau ne stocke pas d'objet. Le commentaire actuel de `orders.ts`, qui confie aussi les séances à Medusa, est l'ancienne lecture. Cette règle la remplace.

### AD-5 — Une idée nouvelle est un module

- **Binds:** all
- **Prevents:** une page à moitié faite pour un cas futur, ou une réécriture du site pour un nouveau métier
- **Rule:** on construit maintenant la réservation et la vente, pour le thème Ligne. Une prise sans module n'a pas d'écran. Un cas plus tard est un paquet, plus des modules déjà prévus ou un module nouveau. Il ne réécrit pas les pages.

### AD-6 — Les remplaçants d'aujourd'hui disent qu'ils attendent

- **Binds:** all
- **Prevents:** des coulisses qui prétendent qu'un outil tourne alors qu'un fichier fait le travail
- **Rule:** tant que Medusa, Supabase et l'habit hébergé ne sont pas branchés, deux ports disjoints tiennent le geste derrière `orders`. Le port créneau est le seul à écrire `compteId`, le début, la fin et le statut. Réserver appelle tenir. Rendre et garder appellent clore. Le port vente n'écrit que l'objet, la décision, les deux prix copiés, et `reservationId`. Il ne réécrit pas la ligne du créneau. L'achat immédiat n'est pas lu comme un créneau. `habit.ts` tient le paquet. Les coulisses nomment le remplaçant et l'outil prévu. Ces commandes gardent le même nom quand Supabase et Medusa remplacent `orders`. Les pages ne changent pas.

## Conventions

| Sujet | Convention |
| --- | --- |
| Noms | La cible : créneau, objet, réservation, décision, habit. Le dépôt d'aujourd'hui dit encore séance, paire et Ligne. |
| Prix | Entiers en centimes. Le prix gardé est la copie du prix de l'objet moins la copie du prêt, toutes deux prises au moment de mettre de côté. |
| Compte | Cible : e-mail et mot de passe dans Supabase, et l'e-mail seul n'ouvre pas le tarif membre. Aujourd'hui le code ouvre ce tarif par un e-mail déjà connu, sans mot de passe. L'accueil ne lit pas le mot de passe. |
| Thème | Un paquet par thème. Ligne est le seul construit. Les autres sont des paquets plus tard. |

## Stack déjà dans le dépôt

Versions lues dans `web/package.json` et dans son lock. `node_modules` n'a pas été relu. La table est le moteur des pages, pas l'outillage de test. Deux `@types/node` coexistent, 20 dans `web` et 22 à la racine : aucune version de Node n'est épinglée ici.

| Nom | Version |
| --- | --- |
| Next.js | 16.4.6 |
| React | 19.3.0 |
| React DOM | 19.3.0 |
| TypeScript | déclaré ^5, lock 5.9.3 |
| Tailwind CSS | 4.3.3 |

Medusa, Supabase, Sanity, n8n, Resend, Docker et Vercel sont choisis. Leur version s'épingle le jour où on les installe.

## Où ça tourne

```mermaid
flowchart TB
  visitor[Visiteur]
  vercel[Vercel ou la machine]
  next[Pages Next.js]
  orders[orders et habit.ts aujourd'hui]
  supabase[Supabase plus tard]
  medusa[Medusa plus tard]
  docker[Docker]
  n8n[n8n et Resend plus tard]
  visitor --> vercel --> next
  next --> orders
  next --> supabase
  next --> medusa
  docker --> medusa
  docker --> n8n
```

Aujourd'hui le site tourne sur la machine. Vercel ne montre le site que lorsque quelqu'un d'autre doit l'ouvrir. Docker n'est pas installé : Medusa et n8n attendent.

## Report

| Zone | Vit dans | Règle |
| --- | --- | --- |
| Pages | Next.js | AD-2 |
| Paquet du thème | habit, plus tard Sanity | AD-1 |
| Créneau et compte | Supabase, aujourd'hui orders | AD-4 |
| Objet et vente | Medusa, aujourd'hui orders | AD-3, AD-4 |
| Message | n8n et Resend, pas encore | AD-5 |
| Coulisses | les pages | AD-6 |

## Plus tard

- Mot de passe oublié, paiement, abonnement, addition, livraison.
- Le deuxième thème concret. Le restaurant est un exemple, pas un chantier.
- Les versions des outils pas encore installés.
- Le détail des écrans de Ligne : première visite, qui marque un compte membre, ce que l'accueil voit. Ce n'est pas une règle d'architecture.
