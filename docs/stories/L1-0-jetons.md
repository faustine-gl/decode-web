# L1-0 — Jetons dans un seul fichier

<!-- Un fichier. Une branche story/L1-0-jetons partant de main, une PR. -->

**Lot :** 1  **Dépend de :** aucune  **Maquette :** direction non validée. Palette neutre, remplaçable.

## Le geste
On remplace le fichier de jetons par un autre, puis on remet le fichier provisoire.

## Critères de fin
- [ ] Un seul fichier porte les polices et les couleurs : `app/app/tokens.css`
- [ ] Polices : Barlow (texte), Barlow Condensed (titres), JetBrains Mono (voile)
- [ ] Valeurs provisoires, neutres : `--paper` `#f5f5f5`, `--card` `#ffffff`, `--ink` `#111111`, `--muted` `#666666`, `--line` `#dddddd`, `--action` `#111111`, `--action-hover` `#333333`
- [ ] Aucun composant, et pas `globals.css`, n'écrit un hex

## Jusqu'au bout
1. **Geste et inverse** — remplacer le fichier par une autre palette (les noms restent) / remettre le fichier provisoire. `--action` redevient `#111111`.
2. **Icône** — sans interface. Ce n'est pas un écran.
3. **Couleur** — les hex vivent seulement dans ce fichier. Noms : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--action`, `--action-hover`, `--font-texte`, `--font-titre`, `--font-mono`. Pas de bleu tant que Faustine n'a pas validé la direction.
4. **Hover et états** — sans interface. Le survol utilise `--action-hover`. L'inactif et le vide utilisent `--muted`. L'erreur est un texte `--ink` : la palette provisoire n'ajoute pas de couleur d'erreur.
5. **Test** — le fichier se charge et les noms ci-dessus existent. Après échange, `--action` change et les noms restent. Après retour, `--action` vaut `#111111`.

## Hors de cette story
Pas d'écran nouveau. Pas d'accueil. Pas de page salle. Pas de voile. Pas de palette finale.
