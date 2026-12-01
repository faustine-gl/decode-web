# /cadrer — cadrer un projet

Lis `docs/intention.md`. S'il est vide, demande d'abord l'idée en 3 phrases et remplis-le.

Vérifie ensuite que `docs/decisions.md` contient `DIRECTION CHOISIE` et une ligne `AVIS :` avec le verdict `continuer` ou `ajuster`. Sinon, dis ce qui manque et propose `/brainstorm`, `/benchmark` ou `/avis-franc`, puis arrête-toi. Relis aussi les specs de référence de `docs/benchmark.md` : elles nourrissent tes options.

Puis pose les questions de cadrage **en une seule liste numérotée**, pour que je réponde « 1. … 2. … ». Pour chaque question, propose 2 ou 3 options courtes (A, B, C), sauf pour les noms et les dates.

1. Qui commande ? (client, Decode Pro, projet perso, école)
2. Qui valide, et à quelle date ?
3. À quoi verra-t-on que c'est réussi ? (un chiffre ou un test observable)
4. Pour qui, et quel problème on règle ?
5. MVP : les 5 choses dedans au maximum. Et ce qui est dehors ?
6. Techno : imposée, déjà choisie, ou à choisir ? (si c'est à choisir : qui tranche, et avant quand)
7. Budget et comptes : qui paie, quels comptes existent déjà, lesquels il faut créer ?
8. Assets : textes, photos, accès. Qui les fournit, et quand ?
9. Échéance, et combien de jours par semaine je peux y passer ?

Ensuite :
- Note chaque réponse dans `docs/brief.md`. Une réponse « je ne sais pas » devient une question ouverte avec une date pour la trancher.
- Mets tout ce qui est « plus tard » dans la section « Pour plus tard » du brief.
- Propose un découpage en lots dans `docs/lots.md`. Le lot 0, c'est toujours les maquettes et les specs.
- Termine par : « Le brief tient-il ? Si oui, écris `BRIEF VALIDÉ — date` dans decisions.md. »
- Ne code rien.
