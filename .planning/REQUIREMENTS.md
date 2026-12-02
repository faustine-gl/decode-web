# Requirements: Vitrine Decode

**Defined:** 2026-12-02
**Core Value:** Votre problème, réglé sous vos yeux.

Les critères détaillés restent dans `docs/stories/`. Cette liste ne les réécrit pas.

## v1 Requirements

### Socle

- [ ] **APP-01**: L'app neuve vit dans `app/`, Next.js 16, routeur App, Node 24. `web/` ne change pas.
- [ ] **APP-02**: `/` répond, avec l'accueil vide tant que Sanity n'est pas publié (L1-1).
- [ ] **ACC-01**: Inscription et connexion essai ou membre (L1-2), sans e-mail.
- [ ] **SEA-01**: Réserver et annuler une séance (L1-3). L'e-mail attend le domaine.

### Démo

- [ ] **SHOP-01**: Catalogue Medusa 2 en Docker local, six modèles, sans montant (L2-1).
- [ ] **SHOP-02**: Pointure, panier, commande fictive, annulation (L2-2).
- [ ] **TXT-01**: Accueil et méthode lus dans Sanity 6 (L2-4).

## v2 Requirements

- **MAIL-01**: E-mails Resend depuis `decodons.fr` une fois le domaine acheté (L1-4, L2-3, L2-5).
- **N8N-01**: n8n 2 sur Oracle, à la mise en ligne. En attendant, Docker local.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Reprise de `web/` | Décision du 2026-12-01 |
| Medusa v1, Sanity v2, routeur Pages, Node 22 | Versions en fin de course |
| Medusa Cloud à 29 $ | Reporté à la mise en ligne |
| Prix, offres, cas client | Brief validé |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| APP-01 | Phase 1 | Pending |
| APP-02 | Phase 1 | Pending |
| ACC-01 | Phase 2 | Pending |
| SEA-01 | Phase 3 | Pending |
| SHOP-01 | Phase 4 | Pending |
| SHOP-02 | Phase 4 | Pending |
| TXT-01 | Phase 5 | Pending |
| MAIL-01 | — | Bloqué, domaine |
| N8N-01 | — | Bloqué, mise en ligne |

**Coverage:**
- v1 requirements: 7 total
- Mapped to phases: 7
- Unmapped: 0

---
*Requirements defined: 2026-12-02*
*Last updated: 2026-12-02 after the reconstruction stack was confirmed*
