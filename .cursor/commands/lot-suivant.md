# /lot-suivant — préparer les stories du lot suivant

Vérifie d'abord :
- `BRIEF VALIDÉ` est dans `docs/decisions.md` ;
- le lot précédent est marqué « fini » dans `docs/lots.md` (sauf pour le lot 0) ;
- les maquettes du lot visé sont validées (une ligne dans decisions.md).
Si une condition manque, dis laquelle et arrête-toi.

Sinon, pour le lot suivant :
1. Découpe-le en stories de 1 à 2 jours, chacune avec un seul geste visible.
2. Écris chaque story dans `docs/stories/LN-XX-nom.md` à partir de `docs/stories/_modele.md`.
3. Note les dépendances. Les stories sans dépendance peuvent partir en parallèle, une par sous-agent, chacune sur sa branche depuis `main`.
4. Mets à jour la liste du lot dans `docs/lots.md`.
5. Pose au plus 3 questions, au format A / B / C avec ta recommandation.

Ne code rien.
