# Statut

Mis à jour le 10 décembre 2026 (en-tête du planning).

| | |
| --- | --- |
| Dépôt | `faustine-gl/decode-web` |
| Étape BMAD | Construction des écrans validés. |
| Lot en cours | Planning, salle, mes séances et connexion, brief `docs/brief-construction-lot1.md`. |
| Dernière action | L’en-tête du planning reprend le hero de l’accueil : photo derrière la navigation, période, titre et phrase à gauche, prochain départ à droite. L’étiquette « Image générée – fictive » est retirée de tout le site (décision du 10 décembre). Les migrations de `supabase/migrations/` sont appliquées sur le projet hébergé. |
| Maquettes | `docs/maquettes/`, validées le 8 décembre 2026. Le voile est hors lot. |
| V1 | 22 janvier 2027 |
| Site | https://decode-vitrine.vercel.app |
| Clé Supabase | Préférer `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dans Vercel. `NEXT_PUBLIC_SUPABASE_ANON_KEY` ne sert que de repli tant que la clé publique n'est pas posée. |
| Décision ouverte | Prix des cinq modèles hors Rase, et prix de location. Texte de la FAQ « Où sont les prix ? ». Achat de decodons.fr : rien sans feu vert. Hébergement Medusa : lot 2. Hébergement n8n : lot 3. |
| Bloqué | E-mails vers n'importe qui : domaine non acheté. En attendant, Resend n'envoie que depuis son domaine de test, vers une adresse vérifiée. Oracle : inscription refusée, on ne le reprend pas. |

Formules, boutique, fiche produit et panier attendent les prix et la FAQ. Réserver une place (hybride, renfo) et les écrans sans maquette (confirmation, gestion de séance, espace salle) restent un état simple. Un service absent affiche « Supabase est en pause ».

Du 14 au 18 décembre 2026, Faustine est en semaine d'école. L'agent travaille. Elle relit après.

À ignorer : `_bmad-output/planning/` et `tests/parity/`. Obsolètes, gardés pour l'historique.

Archives :

- `archive/avant-methode-2026-12-04` — dépôt avant ce profil, y compris `.planning/`
- `archive/gsd-core-2026-12-04` — essai GSD Core

## Prochaines étapes

- Faustine : poser `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dans Vercel quand la clé publique du projet existe. Trancher les prix hors Rase et le texte de FAQ. Le thème Labo de ces écrans se change en une ligne de `themesParRoute` si elle veut le Clair.
- Agent : aucune, tant que les prix et la FAQ ne sont pas tranchés.
