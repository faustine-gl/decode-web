# DECODE_PRO

Fichier de reprise. Un agent le lit après `AGENTS.md`. Les règles ne changent pas d'un dépôt à l'autre. Seule la section « À remplir » change.

## Règles

Elles sont dans `AGENTS.md` et `.cursor/rules/decode-pro.mdc`. On ne les réécrit pas ici.

## Documents

| Fichier | Rôle |
| --- | --- |
| `README.md` | Quatre liens en tête, puis ce qu'est le dépôt |
| `STATUS.md` | Où en est le travail, mis à jour à chaque lot |
| `docs/brainstorm.md` | Directions comparées |
| `docs/benchmark.md` | Références réelles |
| `docs/brief.md` | Brief |
| `docs/prd.md` | Ce que le produit fait |
| `docs/architecture.md` | Comment c'est construit |
| `docs/decisions.md` | Décisions datées |
| `docs/parking.md` | Idées qui ne sont pas le lot en cours |
| `docs/lots.md` | Lots, dans l'ordre |
| `docs/stories/` | Stories |

Pas de page HTML de suivi tant que ce n'est pas demandé. Ici : pas avant le lundi 7 décembre 2026 au soir.

## À remplir

- Dépôt : `faustine-gl/decode-web`
- Hub Notion : https://app.notion.com/p/42c581b52a25810886b9c21d85f5671d
- Méthode : https://app.notion.com/p/42c581b52a2581849626e5f10729d470
- Site : https://decode-vitrine.vercel.app
- Produit : vitrine Decode. Cadrage A : une démo jouable et fonctionnelle, avec de vraies stacks, derrière le site de l'agence. La démo Club Ligne est dans `app/`.
- Étape BMAD : architecture.
- Maquettes : lot 0 à refaire dans Figma, https://www.figma.com/design/huP4VpVw12HC7HiQxF2CYP. Validation visée du 9 au 11 décembre 2026. Les HTML du dépôt ne font plus foi pour le design.
- Échéance : V1 le 22 janvier 2027.
- Jetons : fichier unique `app/app/tokens.css`, palette neutre provisoire (noir, blanc, gris), Barlow, Barlow Condensed, JetBrains Mono. La direction (affiche et plan de salle) et le voile attendent la validation de Faustine.
- Socle du 7 décembre 2026, avant la validation complète du lot 0 : jetons, Supabase Auth (e-mail et mot de passe, plus « Essayer avec un compte démo »), accueil hero A, page salle. Medusa au lot 2, Docker local, pas de Cloud. n8n au lot 3, hébergement à trancher.
- Brief de Glass : aucune copie dans le dépôt.
- Propre à ce dépôt, à garder : `docs/intention.md`, `docs/textes.md`, `docs/stories/`, `docs/METHODE.md`, `docs/jcode-fanout.md`, `.cursor/rules/cadrage.mdc`, `.cursor/rules/story-gate.mdc`, `.cursor/rules/party-must-inventory.mdc`, `.cursor/rules/parallel-builds.mdc`, `.cursor/commands/`.
- Avant ce profil : `archive/avant-methode-2026-12-04`. L'essai GSD Core : `archive/gsd-core-2026-12-04`.
- À ignorer : `_bmad-output/planning/` et `tests/parity/`. Obsolètes, gardés pour l'historique. On ne les suit pas.
- Suite : lire `STATUS.md`.
