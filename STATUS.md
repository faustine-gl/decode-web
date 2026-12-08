# Statut

Mis à jour le 7 décembre 2026.

| | |
| --- | --- |
| Dépôt | `faustine-gl/decode-web` |
| Étape BMAD | Architecture. Le socle est spécifié, pas encore codé. |
| Lot en cours | Socle, avant la validation complète du lot 0. |
| Dernière action | Connexion Supabase Auth sur l'écran existant, avec le bouton compte démo. Pas d'écriture dans les tables. |
| Maquettes | Fichier https://www.figma.com/design/huP4VpVw12HC7HiQxF2CYP. Hero A et page salle retenus. Le voile des coulisses et la palette finale attendent un passage Figma de Claude. |
| V1 | 22 janvier 2027 |
| Site | https://decode-vitrine.vercel.app |
| Décision ouverte | Achat de decodons.fr, rien n'est acheté sans feu vert. Hébergement de production de Medusa : lot 2. Hébergement de n8n : lot 3. |
| Bloqué | E-mails vers n'importe qui : domaine non acheté. En attendant, Resend n'envoie que depuis son domaine de test, vers une adresse vérifiée. Oracle : inscription refusée, on ne le reprend pas. |

Périmètre de ce soir, pas encore codé. Grok le demandera à 20 h 45.

1. Jetons : faits. Fichier unique, palette neutre. La direction visuelle n'est pas validée.
2. Auth Supabase et compte démo : branchés sur l'écran de connexion. Les secrets sont dans Vercel, pas dans le dépôt.
3. Accueil et page salle : pas commencés. Ils attendent la validation de la direction et des maquettes.

Medusa reste au lot 2, en Docker local. Pas de Medusa Cloud, pas de 29 $. n8n reste au lot 3. Un service absent affiche « service en pause ».

Du 14 au 18 décembre 2026, Faustine est en semaine d'école. L'agent travaille. Elle relit après.

À ignorer : `_bmad-output/planning/` et `tests/parity/`. Obsolètes, gardés pour l'historique.

Archives :

- `archive/avant-methode-2026-12-04` — dépôt avant ce profil, y compris `.planning/`
- `archive/gsd-core-2026-12-04` — essai GSD Core

## Prochaines étapes

- Faustine : essayer la connexion, le compte démo et une inscription hors @ligne.club, sur la preview puis en production. Valider la direction visuelle avant l'accueil et la page salle.
- Agent Cursor : aucune tant que cet essai n'est pas fait.
