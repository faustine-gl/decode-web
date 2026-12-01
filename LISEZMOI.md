# Kit de cadrage — installation en 2 minutes

1. Copiez `.cursor/` et `docs/` à la racine du dépôt du nouveau projet.
2. Dans Cursor, ouvrez le dépôt. La règle `.cursor/rules/cadrage.mdc` s'applique à tous les agents.
3. Écrivez l'idée en 3 phrases dans `docs/intention.md`.
4. `/brainstorm` : 3 à 5 directions. Choisissez, puis écrivez `DIRECTION CHOISIE` dans `docs/decisions.md`.
5. `/benchmark` : 6 à 10 références avec liens, et les specs de référence.
6. `/avis-franc` : le verdict continuer, ajuster ou tout changer. Écrivez la ligne `AVIS :`. Si c'est « tout changer », retour au 4.
7. Lancez `/cadrer` et répondez « 1. … 2. … ».
8. Quand le brief tient, écrivez `AAAA-MM-JJ — BRIEF VALIDÉ` dans `docs/decisions.md`.
9. Lancez `/lot-suivant` pour les stories du lot 0 (maquettes), puis lot par lot.

Au quotidien : `/cap` au début de chaque session, `/parking` dès qu'une idée arrive, `/avis-franc` dès que le projet semble dériver.
Après chaque weekly (notes dans Notion) : reportez les décisions dans `decisions.md` et triez le parking.

Si le dépôt a déjà `_bmad-output/`, il reste le brouillon des agents. Ce qui fait foi, c'est `docs/`.

Git est géré par les agents. Faustine ne touche jamais à git et ne lit pas les PR. L'agent fait lui-même les commits, la PR et la fusion une fois la story terminée et vérifiée. Il ne prévient Faustine que si quelque chose bloque ou demande sa décision.
