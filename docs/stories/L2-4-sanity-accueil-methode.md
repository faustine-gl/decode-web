# L2-4 — Publier l'accueil et la méthode dans Sanity

<!-- Écrite le 2026-12-01 depuis l'intitulé de docs/lots.md, la maquette agence, docs/textes.md et docs/architecture.md. -->

**Lot :** 2  **Dépend de :** L1-1  **Maquette :** `_bmad-output/planning/maquettes/agence/index.html` (accueil, méthode) et l'entrée de `_bmad-output/planning/maquettes/demo/index.html`

Le compte Sanity est absent. Faustine le crée (L0-7). Cette story ne le crée pas. Le compte Studio n'est pas une ligne `comptes`.

## Le geste
On ouvre l'accueil et on lit la promesse, les cinq scénarios et la méthode.

## Critères de fin
- [ ] `/` lit Sanity : `accueil` et les cinq `scenario`
- [ ] `/methode` lit le document `methode`, quatre étapes
- [ ] « Voir la démo » ouvre `/demo`, qui lit les mêmes cinq scénarios
- [ ] Les textes sont ceux de `docs/textes.md`, sans prix et sans offre

## Jusqu'au bout
1. **Geste et inverse** — « Voir la démo » ouvre le choix du scénario. La marque « Decode » et « Retour à l’accueil » ramènent à `/`. Le scénario 1 ouvre `/demo/planning`. Le scénario 2 ouvre `/demo/boutique`.
2. **Icône** — sans icône.
3. **Couleur** — jetons de la maquette agence : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`, `--cobalt-hover`. La démo, sur `/demo`, garde le survol `--ink` de sa maquette.
4. **Hover et états** — bouton principal agence : fond `--cobalt`, survol `--cobalt-hover`. Quiet : survol `--paper`. Inactif : opacité 0,4. Accueil vide (document absent) : « La promesse n’est pas encore publiée. » Les trois étapes et les deux boutons restent. Méthode vide : « Les 4 étapes ne sont pas encore publiées. » Entrée vide : « Aucun scénario publié. » Chargement : squelette, sans texte inventé. Erreur : « La page ne s’affiche pas. Rien n’a été changé. » et « Réessayer ». Pause Supabase ou n8n : la page reste.
5. **Données** — types Sanity `accueil`, `scenario`, `methode`, champs de `docs/architecture.md`. Textes : `docs/textes.md`, recopiés tels quels, y compris la phrase coulisses du scénario 3.
6. **Test** — `tests/parity/l2-4/accueil-methode.spec.ts` : le titre « Votre problème, réglé sous vos yeux. », les cinq douleurs, les quatre étapes, le scénario 1 mène au planning, le scénario 2 mène à la boutique. « Réserver 30 minutes » est inactif.

## Valeurs
Chemins : `/`, `/methode`, `/demo`. Le bouton « Réserver 30 minutes » reste inactif : le choix du créneau est le lot 3 (L3-7). On ne construit pas le panneau.

`/demo` liste les cinq scénarios dans l'ordre, douleur entre guillemets. Scénarios 3, 4 et 5 ne s'ouvrent pas : le 5 (avant / après) est le lot 4, le rapport est le lot 3, le contact a son écran en L2-5. Ils montrent le vécu, et les scénarios 3 et 4 montrent la suite déjà écrite dans la maquette : « La suite est le formulaire de contact, sur les pages de l’agence. » et « La suite est le rapport du lundi, avec les e-mails. » Pas d'autre phrase.

Le header agence a « Decode », « Accueil », « Méthode ». L2-5 ajoute « Contact ». Pas de lien « Outils » : la page stack et les seize fiches sont L4-2.

Variables, sans valeur : `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_TOKEN`.

On ne publie pas `technoBranchee`, `ficheTechno`, ni `apparence`.

## Hors de cette story
Pas de page stack. Pas de scénario 5 jouable. Pas de rendez-vous. Pas de compte Sanity créé par l'agent. Pas de réécriture de `docs/textes.md`.
