# L1-0 — Jetons dans un seul fichier

<!-- Un fichier. Une branche story/L1-0-jetons partant de main, une PR. -->

**Lot :** 1  **Dépend de :** aucune  **Maquette :** palette provisoire. La palette finale attend Claude.

## Le geste
On remplace le fichier de jetons par un autre, puis on remet le fichier provisoire.

## Critères de fin
- [ ] Un seul fichier porte les polices et les couleurs
- [ ] Polices : Barlow (texte), Barlow Condensed (titres), JetBrains Mono (voile)
- [ ] Valeurs provisoires, déjà dans l'app : `--paper` `#f3f1ec`, `--card` `#ffffff`, `--ink` `#1c1b19`, `--muted` `#5e5a54`, `--line` `#e3dfd6`, `--cobalt` `#3D48FF`, `--cobalt-hover` `#2f39db`
- [ ] Aucun composant n'écrit un hex

## Jusqu'au bout
1. **Geste et inverse** — remplacer le fichier par une autre palette (les noms restent) / remettre le fichier provisoire. `--cobalt` redevient `#3D48FF`.
2. **Icône** — sans interface. Ce n'est pas un écran.
3. **Couleur** — les hex vivent seulement dans ce fichier. Noms : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`, `--cobalt-hover`, `--font-texte`, `--font-titre`, `--font-mono`. Pas de second bleu.
4. **Hover et états** — sans interface. Le survol utilise `--cobalt-hover`. L'inactif et le vide utilisent `--muted`. L'erreur est un texte `--ink` : la palette provisoire n'ajoute pas de couleur d'erreur.
5. **Test** — le fichier se charge et les noms ci-dessus existent. Après échange, `--cobalt` change et les noms restent. Après retour, `--cobalt` vaut `#3D48FF`.

## Hors de cette story
Pas d'écran. Pas de voile. Pas de palette finale.
