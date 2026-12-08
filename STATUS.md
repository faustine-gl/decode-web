# Statut

Mis à jour le 8 décembre 2026.

| | |
| --- | --- |
| Dépôt | `faustine-gl/decode-web` |
| Étape BMAD | Construction des écrans validés. |
| Lot en cours | Écrans 1 et 2 du brief `docs/brief-construction-lot1.md` : accueil et plan de salle, thème Labo. |
| Dernière action | Accueil et plan de salle composés de blocs sans contenu en dur. Sans base, l’écran dit que Supabase est en pause et n’invente pas de séance. Les migrations, avec le RLS sur chaque table, ne sont pas appliquées sur le projet hébergé. |
| Maquettes | `docs/maquettes/`, validées le 8 décembre 2026. Le voile est hors lot. |
| V1 | 22 janvier 2027 |
| Site | https://decode-vitrine.vercel.app |
| Clé Supabase | Préférer `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dans Vercel. `NEXT_PUBLIC_SUPABASE_ANON_KEY` ne sert que de repli tant que la clé publique n'est pas posée. |
| Décision ouverte | Thème des pages autres que l'accueil et le plan de salle (défaut : Labo). Prix des cinq modèles hors Rase, et prix de location. Texte de la FAQ « Où sont les prix ? ». Achat de decodons.fr : rien sans feu vert. Hébergement Medusa : lot 2. Hébergement n8n : lot 3. |
| Bloqué | E-mails vers n'importe qui : domaine non acheté. En attendant, Resend n'envoie que depuis son domaine de test, vers une adresse vérifiée. Oracle : inscription refusée, on ne le reprend pas. |

Les écrans autres que l'accueil et le plan de salle attendent les décisions ci-dessus. Un service absent affiche « Supabase est en pause ».

Du 14 au 18 décembre 2026, Faustine est en semaine d'école. L'agent travaille. Elle relit après.

À ignorer : `_bmad-output/planning/` et `tests/parity/`. Obsolètes, gardés pour l'historique.

Archives :

- `archive/avant-methode-2026-12-04` — dépôt avant ce profil, y compris `.planning/`
- `archive/gsd-core-2026-12-04` — essai GSD Core

## Prochaines étapes

- Faustine : poser `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dans Vercel quand la clé publique du projet existe. Trancher le thème des autres pages, les prix hors Rase, le texte de FAQ.
- Agent : les écrans après le plan de salle attendent les décisions ouvertes. Les migrations restent à appliquer à part, sur le projet hébergé.
