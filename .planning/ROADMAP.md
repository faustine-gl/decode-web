# Roadmap: Vitrine Decode

## Overview

On reconstruit l'app dans `app/`. Les stories de `docs/stories/` restent le détail. Les e-mails et Oracle attendent.

## Phases

- [ ] **Phase 1: App neuve** - Next.js 16 dans `app/`, porte Club Ligne
- [ ] **Phase 2: Comptes** - Supabase, essai ou membre
- [ ] **Phase 3: Séances** - réserver et annuler, sans e-mail
- [ ] **Phase 4: Boutique** - Medusa 2 local, catalogue et commande fictive
- [ ] **Phase 5: Textes** - Sanity 6, accueil et méthode

## Phase Details

### Phase 1: App neuve
**Goal**: `/` répond dans `app/` avec la porte de Club Ligne, sans toucher `web/`
**Depends on**: Nothing
**Requirements**: APP-01, APP-02
**Success Criteria** (what must be TRUE):
  1. `npm run build --prefix app` passe sur Node 24
  2. La porte est la page de salle : le nom du club, la photo, les séances à venir, Se connecter, Découvrir nos offres
  3. `web/` n'a pas changé
**Plans**: 1 plan

Plans:
- [ ] 01-01: Poser l'app Next.js 16 et l'accueil vide

### Phase 2: Comptes
**Goal**: Inscription et connexion
**Depends on**: Phase 1
**Requirements**: ACC-01
**Success Criteria** (what must be TRUE):
  1. Un essai s'inscrit et se déconnecte
**Plans**: TBD

### Phase 3: Séances
**Goal**: Réserver et annuler
**Depends on**: Phase 2
**Requirements**: SEA-01
**Success Criteria** (what must be TRUE):
  1. Une réservation confirmée s'annule et la place revient
**Plans**: TBD

### Phase 4: Boutique
**Goal**: Catalogue et commande sans montant
**Depends on**: Phase 1
**Requirements**: SHOP-01, SHOP-02
**Success Criteria** (what must be TRUE):
  1. Six modèles, une commande fictive, aucun montant
**Plans**: TBD

### Phase 5: Textes
**Goal**: L'accueil lit Sanity
**Depends on**: Phase 1
**Requirements**: TXT-01
**Success Criteria** (what must be TRUE):
  1. La promesse publiée remplace la notice vide
**Plans**: TBD

---
*Last updated: 2026-12-02*
