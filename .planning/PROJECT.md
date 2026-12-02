# Vitrine Decode

## What This Is

Le site vitrine de Decode montre à un dirigeant de PME son problème réglé sous ses yeux, dans le club fictif Club Ligne, puis les coulisses. Le but est un rendez-vous de 30 minutes. La source du quoi est `docs/brief.md`, `docs/textes.md`, `docs/stories/` et `docs/decisions.md`. Ce fichier ne les remplace pas.

## Core Value

Votre problème, réglé sous vos yeux.

## Business Context

- **Customer**: dirigeants de PME, sans connaissance technique
- **Revenue model**: la vente se fait par le site de l'agence, pas ici
- **Success metric**: des rendez-vous de 30 minutes pris
- **Strategy notes**: `docs/brief.md`

## Requirements

### Validated

- Brief, textes, fonctionnement des trois maquettes (agence, démo, coulisses). Le voile et le design ne sont pas figés.

### Active

- [ ] Reconstruire l'app dans `app/`, à côté de `web/` qui reste abandonné
- [ ] Les stories L1 et L2 qui ne dépendent pas du domaine d'envoi

### Out of Scope

- Réécrire le brief, les textes ou les stories
- Reprendre `web/`
- Medusa Cloud à 29 $, Medusa v1, Sanity v2, routeur Pages, Node 22 comme cible
- Prix, offres, cas client nommé
- Achat de `decodons.fr` et vérification Resend tant que Faustine n'a pas dit d'acheter
- Oracle jusqu'à la mise en ligne

## Context

La carte `.planning/codebase/` décrit le code déjà là, y compris `web/`. Ce dossier est abandonné le 2026-12-01. On ne planifie pas de nouvelles fonctions dedans.

## Constraints

- **Source**: brief, textes, stories, décisions — le code peut être reconstruit
- **Runtime**: Node 24
- **App**: Next.js 16.5, routeur App, React 19.3
- **Boutique**: Medusa 2.23, Docker local
- **Contenu**: Sanity 6.26
- **Automatisation**: n8n 2.50, Docker
- **Tests**: Playwright
- **Hébergement**: Vercel Hobby

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Versions tenues, 2026-12-02 | Ne pas bâtir sur une techno en fin de course | ✓ Good |
| `web/` abandonné | Écrit avant les maquettes | ✓ Good |
| Medusa 2 en local | Pas l'offre Cloud à 29 $ pendant le développement | ✓ Good |

---
*Last updated: 2026-12-02 after Faustine confirmed the reconstruction stack*
