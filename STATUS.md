# Statut

Mis à jour le 11 décembre 2026 (accueil, formules, boutique, panier).

| | |
| --- | --- |
| Dépôt | `faustine-gl/decode-web` |
| Étape BMAD | Construction des écrans validés. |
| Lot en cours | Accueil distinct du planning, formules, boutique, fiche et panier. Le voile reste hors lot. |
| Dernière action | L’accueil présente la salle et le concept, en Labo. L’en-tête du planning reste sombre, photo pleine largeur, sans remonter au filtre. Formules, boutique, fiche et panier sont en Clair. Les prix de démo sont dans `app/content/club-ligne/catalogue.ts` et `formules.ts`. |
| Maquettes | `docs/maquettes/`, validées le 8 décembre 2026. Le voile est hors lot. |
| V1 | 22 janvier 2027 |
| Site | https://decode-vitrine.vercel.app |
| Clé Supabase | Préférer `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dans Vercel. `NEXT_PUBLIC_SUPABASE_ANON_KEY` ne sert que de repli tant que la clé publique n'est pas posée. |
| Décision ouverte | Achat de decodons.fr : rien sans feu vert. Hébergement Medusa : lot 2. Hébergement n8n : lot 3. |
| Bloqué | E-mails vers n'importe qui : domaine non acheté. En attendant, Resend n'envoie que depuis son domaine de test, vers une adresse vérifiée. Oracle : inscription refusée, on ne le reprend pas. |

Grille de démo, à changer d’une ligne dans le contenu :

| | Achat | Location au cours |
| --- | --- | --- |
| Rase (menthe par défaut, 8 coloris, cobalt en dernier) | 129 € | 12 € |
| Initiales, Rase menthe seulement | +15 € | — |
| Cadence | 119 € | 9 € |
| Relance | 149 € | 11 € |
| Appui | 139 € | 10 € |
| Virage | 159 € | 10 € |
| Socle | 109 € | 8 € |

| Formule | Montant |
| --- | --- |
| Séance d’essai | 12 € |
| Carte de 10 séances | 100 € |
| Abonnement | 79 € par mois |

La FAQ « Où sont les prix ? » dit que ces montants sont ceux de la démo, pas ceux de Decode.

Réserver une place (hybride, renfo) et les écrans sans maquette (confirmation, gestion de séance, espace salle) restent un état simple. Le panier est un cookie httpOnly : Medusa le remplacera au lot 2. Un service absent affiche « Supabase est en pause ».

Du 14 au 18 décembre 2026, Faustine est en semaine d'école. L'agent travaille. Elle relit après.

À ignorer : `_bmad-output/planning/` et `tests/parity/`. Obsolètes, gardés pour l'historique.

Archives :

- `archive/avant-methode-2026-12-04` — dépôt avant ce profil, y compris `.planning/`
- `archive/gsd-core-2026-12-04` — essai GSD Core

## Prochaines étapes

- Faustine : poser `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dans Vercel quand la clé publique du projet existe. Relire les montants de démo si un chiffre doit bouger.
- Agent : aucune, une fois cette vitrine relue.
