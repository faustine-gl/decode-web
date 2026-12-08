# Architecture

<!-- Story L0-3. Chaque écran du lot 0 sait d'où vient sa donnée.
     Fait foi avec le brief du 1er décembre 2026. Pas de code dans cette story.
     Le brouillon `_bmad-output/planning/architecture.md` (27 novembre) ne s'applique plus. -->

La structure des dossiers, des thèmes et des blocs est dans [`ARCHITECTURE.md`](../ARCHITECTURE.md).

**Obsolète, ne pas coder.** Les pages agence, les contenus Sanity de l'agence, la table `creneaux` et la prise de rendez-vous restent dans ce fichier comme trace. La source est `docs/decisions.md` et `docs/brief-construction-lot1.md` (8 décembre 2026). Medusa reste en Docker local (pas de Cloud, pas de 29 $) ; son hébergement de production se décide au lot 2. L'hébergement de n8n se décide au lot 3 (Oracle a échoué). Ordre : app et Supabase, puis Medusa, puis n8n. Un service absent utilise l'état « service en pause ».

L'app est une seule Next.js 16, routeur App, sur Node 24. Elle tourne sur Vercel Hobby. Les sept technos branchées sont Next.js, Supabase, Medusa 2 (Docker local, pas Medusa Cloud), Sanity 6, Resend, n8n 2 et Docker. Docker fait tourner Medusa pendant le développement, et n8n. L'hébergement de production de Medusa se décide au lot 2. L'hébergement de n8n se décide au lot 3 : Oracle a échoué (2026-12-07). Le dossier `web/` est abandonné. L'app neuve est dans `app/`. Les pages agence (accueil, méthode, outils, fiches, contact) ne sont pas dans cette app : elles sont le site de l'agence (2026-12-03).

Décision du 2026-12-04, cadrage A. Une seule démo, derrière le site de l'agence : Club Ligne, jouable et fonctionnelle, avec les stacks branchées. Il n'y a pas plusieurs déguisements, ni un second métier. La définition du 1er décembre (un paquet de mots, de photos et de modules allumés ou éteints, réutilisable pour un autre métier) est abandonnée. Les maquettes du lot 0 sont à refaire dans Figma.

Les heures ci-dessous sont en Europe/Paris. Les instants sont stockés en UTC.

## Flux

```mermaid
flowchart TB
  visiteur[Visiteur]
  subgraph vercel [Vercel Hobby]
    next[Next.js]
  end
  supabase[Supabase]
  medusa[Medusa 2, Docker local]
  sanity[Sanity]
  resend[Resend]
  subgraph n8nhost [n8n — hébergement à trancher au lot 3]
    subgraph docker [Docker]
      n8n[n8n]
    end
  end

  visiteur --> next
  next --> supabase
  next --> medusa
  next --> sanity
  next --> resend
  next --> n8n
  supabase -. temps réel du journal .-> visiteur
  docker --> n8n
  n8n --> supabase
  n8n --> medusa
  n8n --> resend
```

| Techno | Rôle dans le flux |
|---|---|
| Next.js | Pages agence, démo Club Ligne, coulisses, formulaires. Seule porte d'écriture des actions du visiteur |
| Supabase | Comptes, séances, réservations, prospects, créneaux, compteurs, limite anti-spam. Le temps réel alimente le journal |
| Medusa 2 | Boutique : 6 modèles, pointures, stock, panier, commande. Docker local pendant le développement. La question Cloud se revoit à la mise en ligne |
| Sanity | Tous les textes et le thème que le scénario 5 modifie |
| Resend | Tous les e-mails |
| n8n | Les 4 workflows. La confirmation et le rappel de rendez-vous ne sont pas sur cette vitrine |
| Docker | Fait tourner n8n. `docker/docker-compose.yml` est versionné au lot 3. Docker n'a pas de donnée métier |

Le navigateur parle à Next.js. Une seule exception : le journal ouvert s'abonne au temps réel Supabase sur `reservations` et `seances`, pour apparaître en moins de 3 secondes.

Next.js envoie lui-même, via Resend : la confirmation de séance, l'annulation de séance, la confirmation de commande, l'accusé de contact. n8n envoie le reste. Ainsi un n8n arrêté ne bloque pas le scénario 1.

En développement, n8n est en Docker local. L'hébergement se décide au lot 3. Oracle a échoué (2026-12-07).

## Les 5 scénarios

| Scénario | Qui produit la donnée |
|---|---|
| 1 — Réserver une séance | Supabase `seances` et `reservations`. Next.js envoie l'e-mail. Le journal lit la ligne |
| 2 — Acheter | Medusa. Next.js envoie l'e-mail de commande |
| 3 — Prospect entrant | Next.js écrit `prospects` et envoie l'accusé. n8n envoie l'alerte et incrémente `compteurs` |
| 4 — Rapport du lundi | n8n lit `compteurs`, `reservations` et Medusa, puis envoie le rapport |
| 5 — Modifier son site seul | Sanity, document `apparence` |

Le rappel J-1 complète le scénario 1. L'alerte stock bas complète le scénario 2. Aucun des deux n'est un scénario de plus.

## Tables Supabase

Sept tables. Les six demandées par la story : `comptes`, `seances`, `reservations`, `prospects`, `creneaux`, `compteurs`. La septième, `limites`, tient la limite par adresse IP du brief : Vercel ne garde pas la mémoire entre deux requêtes.

Le navigateur anonyme ne lit en direct que `seances` et `reservations`, pour le journal. Tout le reste se lit via Next.js. Toutes les écritures du visiteur passent par Next.js, clé serveur, après vérification de la session quand il en faut une. n8n utilise la même clé. La clé anonyme ne lit ni `prospects`, ni `creneaux`, ni `limites`, ni `comptes`.

Le journal affiche le titre de la séance, l'heure et le statut. Il n'affiche ni nom, ni e-mail. L'e-mail reste dans `comptes`, illisible par la clé anonyme.

### `comptes`

Un compte = un utilisateur Supabase Auth réel (e-mail + mot de passe). Le mot de passe reste dans Auth. Cette table est le profil. Décision du 2026-12-07 : cela remplace la connexion simulée du 2026-12-03.

En plus du formulaire, le bouton « Essayer avec un compte démo » ouvre la session de `lea@ligne.club` sans saisie. C'est un vrai utilisateur Auth. Son mot de passe n'est pas dans le dépôt.

| Champ | Type | Règle |
|---|---|---|
| `id` | uuid | Identifiant Auth |
| `email` | texte | Unique, le même que Auth |
| `role` | texte | `essai` ou `membre` |
| `cree_le` | instant | |

L'inscription publique crée un `essai`. Un e-mail déjà présent refuse l'inscription (« compte déjà existant »). Les comptes `membre` sont déposés avec les séances de démo. Leur mot de passe reste hors du dépôt. Le rôle ne change aucun montant : le brief n'en fixe aucun.

Inverse : « Se déconnecter » efface la session. Le compte reste. Le bouton démo rouvre la même session.

### `seances`

| Champ | Type | Règle |
|---|---|---|
| `id` | uuid | |
| `titre` | texte | |
| `coach` | texte | Nom affiché, ex. Inès |
| `duree_min` | entier | 30, 40 ou 45 |
| `niveau` | entier | 1, 2 ou 3 |
| `debut` | instant | |
| `fin` | instant | Après `debut` |
| `capacite` | entier | Supérieur à 0 |
| `cree_le` | instant | |

Les places restantes = `capacite` moins le nombre de `reservations` à `confirmee`. Ce nombre n'est pas stocké. Personne ne crée une séance depuis le site : ce sont des lignes de démo.

### `reservations`

| Champ | Type | Règle |
|---|---|---|
| `id` | uuid | |
| `seance_id` | uuid | Référence `seances` |
| `compte_id` | uuid | Référence `comptes` |
| `statut` | texte | `confirmee` ou `annulee` |
| `cree_le` | instant | |
| `annule_le` | instant | Vide tant que la ligne est `confirmee` |
| `confirmation_envoyee_le` | instant | Posé par Next.js après l'e-mail |
| `annulation_envoyee_le` | instant | Posé par Next.js après l'e-mail d'annulation |
| `rappel_envoye_le` | instant | Posé par le workflow rappel J-1 |

Une seule ligne `confirmee` pour le couple (`seance_id`, `compte_id`).

Réserver : le visiteur est connecté, `debut` est dans le futur, les places restent, aucune ligne `confirmee` pour ce couple. Next.js écrit `confirmee`, puis appelle Resend. Si l'e-mail échoue, la ligne reste et `confirmation_envoyee_le` reste vide.

Annuler : seulement si `debut` est encore dans le futur. Le statut passe à `annulee`, `annule_le` est posé. La ligne reste (l'e-mail d'annulation et le journal en ont besoin). Le planning, « mes séances » et le journal ne montrent que `confirmee` : la ligne disparaît de ces écrans. Next.js envoie alors l'e-mail d'annulation.

### `prospects`

| Champ | Type | Règle |
|---|---|---|
| `id` | uuid | |
| `nom` | texte | |
| `email` | texte | |
| `message` | texte | |
| `statut` | texte | `recu`, puis `alerte_envoyee` |
| `accuse_envoye_le` | instant | Posé par Next.js |
| `alerte_envoyee_le` | instant | Posé par n8n |
| `cree_le` | instant | |

Le formulaire a un champ piège `site_web`. S'il est rempli, Next.js affiche le même accusé et n'écrit rien. Au-delà de la limite IP, l'écran montre une erreur et n'écrit rien.

Il n'y a pas d'écran pour retirer un message. La ligne reste. C'est l'inverse prévu : un envoi piégé ou refusé n'existe pas en base ; un envoi accepté reste.

### `creneaux`

Hors vitrine depuis le 2026-12-03. Cette table ne se construit pas ici. Le rendez-vous se prend sur le site de l'agence. Le détail ci-dessous reste comme trace, il n'est plus à coder.

Un créneau dure 30 minutes. Une ligne = un créneau. Le rendez-vous de l'agence n'exige pas un compte Club Ligne.

| Champ | Type | Règle |
|---|---|---|
| `id` | uuid | |
| `debut` | instant | |
| `fin` | instant | `debut` + 30 minutes |
| `statut` | texte | `libre` ou `reserve` |
| `nom` | texte | Rempli seulement si `reserve` |
| `email` | texte | Rempli seulement si `reserve` |
| `jeton` | texte | Unique. Lien d'annulation |
| `reserve_le` | instant | Rempli seulement si `reserve` |
| `confirmation_envoyee_le` | instant | |
| `rappel_envoye_le` | instant | |
| `annulation_a_compter` | booléen | `vrai` après une annulation, jusqu'au passage de n8n |

Jeu de démo, déposé au lot 3, sans écran d'administration. Du lundi au vendredi, débuts à 9:00, 9:30, 10:00, 10:30, 11:00, 11:30, 14:00, 14:30, 15:00, 15:30, 16:00 et 16:30. Horizon : les 10 prochains jours ouvrés. Un créneau déjà commencé n'est pas proposé.

Réserver : Next.js met `reserve` seulement si la ligne est encore `libre` (une seule écriture gagne). Il enregistre nom, e-mail, `reserve_le` et un `jeton` impossible à deviner. Il ne compte pas lui-même : n8n incrémente `compteurs`.

Annuler : la page ouverte avec le `jeton` remet `libre` et efface nom, e-mail, `reserve_le`, `confirmation_envoyee_le` et `rappel_envoye_le`. Le `jeton` reste pour que la page affiche « annulé ». `annulation_a_compter` passe à vrai seulement si la confirmation avait déjà été envoyée : un rendez-vous jamais compté ne devient pas une annulation comptée. Un second passage ne repose pas le drapeau. Quand le créneau est repris, le nouveau `jeton` remplace l'ancien : l'ancien lien affiche « ce lien n'est plus valable ».

### `compteurs`

Une ligne par clé et par semaine. `semaine` est le lundi de la semaine, en Europe/Paris.

| Champ | Type | Règle |
|---|---|---|
| `cle` | texte | Voir la liste |
| `semaine` | date | Lundi |
| `valeur` | entier | Défaut 0 |

Clés écrites par n8n, et par personne d'autre :

| Clé | Quand |
|---|---|
| `rendez_vous_pris` | E-mail de confirmation de rendez-vous envoyé |
| `rendez_vous_annules` | `annulation_a_compter` traité |
| `prospects` | Alerte prospect envoyée |
| `rapport_envoye` | Rapport du lundi envoyé pour cette semaine. Vaut 1. Empêche un second envoi |

### `limites`

| Champ | Type | Règle |
|---|---|---|
| `ip_hache` | texte | SHA-256 de l'adresse IP et du sel `IP_HASH_SALT`. L'adresse en clair n'est pas stockée |
| `jour` | date | Jour Europe/Paris |
| `compte` | entier | |

Cinq envois par adresse et par jour, en commun pour le contact et le rendez-vous. Le couple (`ip_hache`, `jour`) est unique.

## Les 4 workflows n8n

Exportés au lot 3 dans `n8n/workflows/`. Chacun laisse sa dernière exécution dans n8n. Les coulisses la lisent par l'API n8n. Rien n'est copié dans Supabase.

Si n8n est arrêté, aucun de ces quatre ne part. Les lignes déjà écrites par Next.js restent.

### 1. Rappel J-1 — `rappel-j1.json`

- Déclencheur : tous les jours à 18:00.
- Étapes : lire les `reservations` à `confirmee` dont `rappel_envoye_le` est vide et dont `seances.debut` tombe le lendemain (jour de Paris). Pour chacune, envoyer le rappel via Resend à `comptes.email`, puis poser `rappel_envoye_le`.
- Sortie : un e-mail par séance concernée. Un second passage le même soir n'envoie rien de plus.

### 2. Alerte stock bas — `alerte-stock.json`

- Déclencheur : toutes les heures.
- Étapes : lire les variantes Medusa (une variante = une pointure). Si le stock est inférieur ou égal à 2 et que la métadonnée `alerte_stock` n'est pas posée, envoyer l'alerte à `DECODE_ALERT_EMAIL` et poser la métadonnée. Si le stock repasse au-dessus de 2, retirer la métadonnée, pour qu'une prochaine baisse alerte à nouveau.
- Sortie : un e-mail par pointure en seuil, pas un e-mail par passage horaire.

### 3. Prospect entrant — `prospect-entrant.json`

- Déclencheur : chaque minute.
- Étapes : lire les `prospects` dont `alerte_envoyee_le` est vide. Envoyer l'alerte à `DECODE_ALERT_EMAIL` (nom, e-mail, message). Poser `alerte_envoyee_le`, passer `statut` à `alerte_envoyee`, incrémenter `prospects` sur la semaine de `cree_le`.
- Sortie : un e-mail d'alerte par prospect. L'accusé au visiteur est déjà parti depuis Next.js, au moment de l'enregistrement.

### 4. Rapport du lundi — `rapport-lundi.json`

- Déclencheur : le lundi à 8:00.
- Étapes : si `rapport_envoye` vaut déjà 1 pour la semaine qui vient de se terminer (lundi 0:00 au dimanche 23:59), s'arrêter. Sinon lire, pour cette semaine : `rendez_vous_pris`, `rendez_vous_annules`, `prospects` dans `compteurs` ; le nombre de `reservations` créées et celui des `annule_le` ; le nombre de commandes Medusa. Envoyer un e-mail à `DECODE_ALERT_EMAIL`. Poser `rapport_envoye` à 1.
- Sortie : un seul e-mail. Les textes exacts sont ceux de L0-6.

## Prise de rendez-vous

Hors vitrine depuis le 2026-12-03. Ne pas construire les exports ni les écrans décrits ensuite.

Construite au lot 3. Elle n'est pas l'un des 4 workflows. Deux exports à part : `n8n/workflows/rendez-vous-confirmation.json` et `n8n/workflows/rendez-vous-rappel.json`.

Le visiteur ouvre les créneaux `libre` (Next.js ne renvoie que `id`, `debut`, `fin`, `statut`). Il envoie son nom et son e-mail. Le champ piège et la limite IP sont les mêmes que pour le contact. Next.js réserve la ligne comme décrit dans `creneaux`.

Confirmation — chaque minute : les lignes `reserve` dont `confirmation_envoyee_le` est vide. n8n relit la ligne juste avant d'envoyer, et n'envoie que si elle est encore `reserve`. Resend envoie la confirmation à `creneaux.email`, avec le lien `/rendez-vous/annuler?jeton=…`. n8n pose `confirmation_envoyee_le` et incrémente `rendez_vous_pris`. Si le rendez-vous est dans moins de 24 heures, ce même passage envoie aussi le rappel et pose `rappel_envoye_le`. Le même passage traite `annulation_a_compter` : il incrémente `rendez_vous_annules` et remet le drapeau à faux.

Rappel — tous les jours à 18:00 : les lignes `reserve` dont `rappel_envoye_le` est vide, `confirmation_envoyee_le` est posé, et `debut` tombe le lendemain. Un e-mail, puis `rappel_envoye_le`.

Annulation : la page du `jeton`, décrite dans `creneaux`. Aucun e-mail d'annulation de rendez-vous : les e-mails décidés n'en contiennent pas.

Écran de confirmation juste après le choix : la ligne est `reserve`. Si `confirmation_envoyee_le` est encore vide, la page dit que le créneau est tenu et que l'e-mail partira au prochain passage de n8n.

## E-mails

L'adresse d'envoi est `RESEND_FROM`. La boîte Decode est `DECODE_ALERT_EMAIL`. Les deux sont des variables, pas des adresses écrites ici. Tant que le domaine n'est pas acheté (2026-12-07), Resend n'envoie que depuis son domaine de test, et seulement vers une adresse vérifiée.

| E-mail | Qui l'envoie | Destinataire | Données |
|---|---|---|---|
| Confirmation de réservation | Next.js, après l'insert `confirmee` | `comptes.email` | Titre et heure de la séance |
| Annulation de séance | Next.js, après le passage à `annulee` | `comptes.email` | Titre et heure. Exigé par L1-4. Absent de la liste des 7 e-mails de L0-6 |
| Rappel J-1 | n8n, workflow 1 | `comptes.email` | Titre et heure |
| Confirmation de commande | Next.js, après la commande Medusa | E-mail saisi au panier | Modèles et pointures. Pas de montant dans cet e-mail |
| Alerte stock bas | n8n, workflow 2 | `DECODE_ALERT_EMAIL` | Modèle, pointure, stock |
| Accusé de contact | Next.js, après l'insert `prospects` | `prospects.email` | Le fait que le message est enregistré |
| Alerte prospect | n8n, workflow 3 | `DECODE_ALERT_EMAIL` | Nom, e-mail, message |
| Rapport du lundi | n8n, workflow 4 | `DECODE_ALERT_EMAIL` | Les chiffres décrits au workflow 4 |

Confirmation de rendez-vous et rappel de rendez-vous : supprimés le 2026-12-04. Le rendez-vous se prend sur le site de l'agence.

## Contenus Sanity

| Type | Nombre | Champs | Écrans |
|---|---|---|---|
| `accueil` | 1 | `titre`, `promesse` | Accueil |
| `scenario` | 5 | `cle` (`reserver`, `acheter`, `prospect`, `rapport`, `apparence`), `ordre` (1 à 5), `douleur`, `vecu`, `coulisses` | Accueil, entrée de la démo |
| `methode` | 1 | `etapes` : 3 éléments, chacun `ordre` (1 à 3), `titre`, `texte` | Méthode |
| `technoBranchee` | 7 | `cle` (`next`, `supabase`, `medusa`, `sanity`, `resend`, `n8n`, `docker`), `nom`, `texte` | Page stack, les sept branchées |
| `ficheTechno` | 16 | `slug`, `nom`, `texte` | Fiche d'une techno non branchée |
| `apparence` | 1 | `jeton` : nom d'un jeton déjà présent dans le projet | Avant / après du scénario 5 |

Les 16 fiches, et rien d'autre : Webflow, Payload, Strapi, Shopify, Squarespace, Vendure, Make, Zapier, Power Automate, HubSpot, Twenty, Airtable, Pennylane, Neon, Metabase, Cloudflare.

Le bouton d'accueil est « Voir la démo ». Il n'y a pas de bouton de rendez-vous.

Scénario 5 : le visiteur édite `apparence` dans le Studio Sanity (sans code dans le dépôt). « Avant » lit le document publié. « Après » lit la valeur qu'il vient d'enregistrer. Le compte Studio n'est pas un compte `comptes`.

## Boutique Medusa

6 produits. Une variante = une pointure, avec son stock. Le panier et la commande sont ceux de Medusa. La monnaie du catalogue est l'euro. Le champ prix existe chez Medusa ; cette architecture ne lui donne aucune valeur (aucun montant tant que ce n'est pas décidé).

Le bouton de commande confirme sans carte bancaire. Medusa enregistre un paiement fictif, marqué payé, sans prestataire bancaire. Annuler, depuis l'écran de confirmation : la commande passe annulée, le stock de chaque pointure revient. La démo n'expédie pas, donc l'annulation reste possible.

## Écrans

Chargement : le squelette de l'écran, sans donnée inventée. Erreur (réseau, Medusa ou Sanity injoignable) : un message et un nouvel essai. La donnée déjà enregistrée ne change pas.

« Supabase en pause » = le projet gratuit arrêté après 7 jours sans activité. « n8n en pause » = Docker, ou l'hébergement choisi au lot 3, ne répond pas. Les deux messages sont ceux du brief, pas l'erreur générique.

| Écran | Lecture | Écriture | Vide | Supabase en pause | n8n en pause |
|---|---|---|---|---|---|
| Accueil | Sanity `accueil`, `scenario`. Le bouton ouvre la démo | — | Promesse absente : le texte de L0-2 n'est pas encore publié | La page reste | La page reste |
| Méthode | Sanity `methode` | — | Les 3 étapes manquent | La page reste | La page reste |
| Page stack | Sanity `technoBranchee` et la liste des 16 `ficheTechno` | — | Une des deux listes est vide | La page reste | La page reste. Le lien vers une exécution n8n mènera à l'écran en pause |
| Fiche techno | Un document `ficheTechno` par `slug` | — | Slug inconnu : erreur | La page reste | La page reste |
| Contact | — | Insert `prospects`, ligne `limites`, accusé Resend | Formulaire vide, prêt à écrire | Message de pause. Rien n'est écrit | L'accusé part quand même. L'alerte Decode attend le workflow 3 |
| Choix d'un créneau | `creneaux` dont `statut` = `libre`, colonnes `id`, `debut`, `fin`, `statut` | Passe la ligne à `reserve` | Aucun créneau libre | Message de pause | Le choix et l'enregistrement marchent. L'e-mail attend n8n |
| Confirmation de rendez-vous | La ligne `creneaux` juste réservée | — | — | Message de pause | « Créneau tenu, e-mail en attente » |
| Annulation de rendez-vous | La ligne dont le `jeton` est dans le lien | Retour à `libre`, comme dans `creneaux` | Jeton inconnu : erreur | Message de pause. Le créneau ne change pas | L'annulation est enregistrée. Le compteur `rendez_vous_annules` attend n8n |
| Inscription | Auth Supabase + `comptes` | Crée l'utilisateur et une ligne `essai` | — | Message de pause | L'écran n'appelle pas n8n |
| Connexion | Auth Supabase, e-mail et mot de passe. Bouton « Essayer avec un compte démo » : session de `lea@ligne.club` | Ouvre la session | Champs vides : le bouton du formulaire est inactif. Le bouton démo reste actif | Message de pause. « Mauvais mot de passe » et « compte déjà existant » restent des erreurs distinctes | L'écran n'appelle pas n8n |
| Entrée des scénarios | Sanity `scenario`, ordre 1 à 5 | — | Aucun scénario publié | La page reste | La page reste |
| Planning | `seances` à venir, places calculées | — | Aucune séance à venir | Message de pause | L'écran n'appelle pas n8n |
| Réservation d'une séance | La séance choisie | Insert `reservations` à `confirmee`, puis Resend | Séance complète : le bouton est inactif | Message de pause. Rien n'est écrit | La réservation et son e-mail partent quand même |
| Mes séances | `reservations` à `confirmee` du compte connecté, jointes à `seances` | — | Aucune séance confirmée | Message de pause | L'écran n'appelle pas n8n |
| Annulation d'une séance | Cette réservation | Passe à `annulee`, puis Resend | Déjà annulée, ou séance commencée : bouton inactif | Message de pause. La ligne ne change pas | L'annulation et son e-mail partent quand même |
| Boutique | Produits Medusa | — | Aucun produit | La page reste | La page reste |
| Fiche chaussure | Produit, variantes, stock | — | Pointure en stock 0 : variante inactive | La page reste | La page reste |
| Panier | Panier Medusa | Ajoute ou retire une variante | Panier sans ligne | La page reste | La page reste |
| Confirmation de commande | Commande Medusa | Crée la commande au paiement fictif. L'annulation inverse cette commande | — | La page reste : la commande n'est pas dans Supabase | L'e-mail de commande part depuis Next.js |
| Avant Sanity | `apparence` publié | — | Document absent | La page reste | La page reste |
| Après Sanity | `apparence` que le visiteur vient d'enregistrer | Écriture dans le Studio Sanity | Même valeur qu'avant | La page reste | La page reste |
| Coulisses fermées | Rien | — | Le panneau est fermé, c'est son état normal | Le panneau fermé reste fermé | Le panneau fermé reste fermé |
| Coulisses ouvertes | Démarre la lecture du journal | — | — | Le panneau s'ouvre sur le message de pause | Le panneau s'ouvre. Le journal des séances marche. Le bloc n8n montre la pause |
| Journal en direct | Temps réel sur `reservations` et `seances`. Colonnes affichées : titre, heure, statut `confirmee` | — | Aucune réservation confirmée | Message de pause | Le journal des séances continue |
| Carte d'une techno | La donnée réelle de la ligne suivante | — | La donnée source est vide : la carte le dit | Les cartes Supabase et Resend passent en pause : l'horodatage Resend est lu dans Supabase. Medusa, Sanity et Next.js restent | La carte n8n et la carte Docker passent en pause. Les autres restent |
| Exécution n8n | Dernière exécution de chaque workflow, API n8n, étape par étape | — | Aucune exécution | L'écran n'a pas besoin de Supabase | Message de pause |
| Schéma des flux | Le schéma de ce document, rendu par Next.js | — | — | Le schéma reste | Le schéma reste |
| Chiffres de la semaine | Voir sous le tableau | — | Toutes les valeurs à 0, ce n'est pas une erreur | Message de pause : les lectures Supabase manquent. Le nombre de commandes Medusa reste lisible | Les `compteurs` ne bougent plus. Le message le dit. Les lectures directes restent |

Chiffres de la semaine en cours (lundi au dimanche) :

| Chiffre | Source |
|---|---|
| Rendez-vous pris | `compteurs.rendez_vous_pris` |
| Rendez-vous annulés | `compteurs.rendez_vous_annules` |
| Prospects | `compteurs.prospects` |
| Séances réservées | `reservations` dont `cree_le` est dans la semaine et `statut` est `confirmee` |
| Séances annulées | `reservations` dont `annule_le` est dans la semaine |
| Commandes | Commandes Medusa de la semaine |

Les pages vues restent dans Vercel Web Analytics. Elles ne sont pas copiées dans `compteurs`.

Carte d'une techno, donnée réelle :

| Carte | Donnée |
|---|---|
| Next.js | La page affichée est servie par Next.js |
| Supabase | Dernière `reservations` à `confirmee` : titre et heure |
| Medusa | Stock d'une variante |
| Sanity | `apparence.jeton` publié |
| Resend | Le plus récent entre `confirmation_envoyee_le`, `annulation_envoyee_le` et `accuse_envoye_le` |
| n8n | Heure de la dernière exécution |
| Docker | n8n répond. Sinon la carte est en pause |

Inscription et connexion sont exigées par L1-2. Elles ne figurent pas dans la liste d'écrans du lot 0 : la ligne est au parking.

## Variables

Aucune valeur dans le dépôt. Noms seuls :

`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_TOKEN`, `MEDUSA_BACKEND_URL`, `MEDUSA_PUBLISHABLE_KEY`, `MEDUSA_ADMIN_TOKEN`, `RESEND_API_KEY`, `RESEND_FROM`, `DECODE_ALERT_EMAIL`, `N8N_BASE_URL`, `N8N_API_KEY`, `IP_HASH_SALT`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `DEMO_USER_EMAIL`, `DEMO_USER_PASSWORD`.

`DEMO_USER_EMAIL` et `DEMO_USER_PASSWORD` servent au bouton « Essayer avec un compte démo ». Ils restent côté serveur : jamais de préfixe `NEXT_PUBLIC_`.

`MEDUSA_ADMIN_TOKEN` et les clés n8n restent hors du navigateur. En développement ils sont sur la machine locale. Leur hébergement de production se décide au lot 2 (Medusa) et au lot 3 (n8n).

## Ce document ne décide pas

- Le plan B de n8n, s'il faut un jour le trancher par une ligne datée.
- Le montant des chaussures.
- Le nom de domaine et l'adresse exacte de `DECODE_ALERT_EMAIL` : ils arrivent avec les comptes du lot 0.
- Les textes : ils sont ceux de L0-2, rangés ensuite dans Sanity.
