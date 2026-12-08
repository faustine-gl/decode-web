# Architecture de l’app

L’app Next.js est dans `app/`. Elle sert une marque à la fois. Club Ligne est la première. Une autre marque reprend les mêmes blocs et change le contenu et le thème.

`docs/architecture.md` décrit les flux et les données. Les pages agence, la table `creneaux` et la prise de rendez-vous qui y figurent ne se construisent pas.

## Dossiers

| Dossier | Rôle |
| --- | --- |
| `app/content/<marque>/` | Textes, navigation, coachs, types de séance, catalogue. Aucun composant. |
| `app/lib/content.ts` | Lit la marque choisie par `SITE_ID` (défaut `club-ligne`). Les pages passent par là. |
| `app/themes/` | `labo.css` et `clair.css`. Seuls fichiers autorisés à écrire une couleur, une police ou un rayon. |
| `app/blocks/<bloc>/` | Un composant public, des props `content`, pas de lecture de données. |
| `app/lib/` | Session, validation zod, clients Supabase. |
| `app/app/` | Pages. Une page aligne des blocs. |

## Jetons

Noms canoniques, sur `[data-theme="labo"]` et `[data-theme="clair"]` : `--bg`, `--surface`, `--text`, `--text-secondary`, `--border`, `--accent`, `--accent-hover`, `--on-accent`, `--accent-soft`, `--success`, `--danger`, `--focus`, `--radius`, `--radius-bouton`, `--shadow`, `--font-titre`, `--font-texte`, `--font-mono`.

Alias, pour compatibilité : `--paper` vaut `--bg`, `--ink` vaut `--text`, `--muted` vaut `--text-secondary`, `--line` vaut `--border`, `--card` vaut `--surface`, `--action` vaut `--accent`, `--on-action` vaut `--on-accent`. Les composants n’utilisent que les noms canoniques.

Jetons de photo et de marge, dans les mêmes fichiers : `--on-photo`, `--on-photo-muted`, `--scrim-hero`, `--bouton-fantome`, `--pad`, `--pad-mobile`.

Le thème d’une route est une ligne de config : `themesParRoute` dans `content/<marque>/site.ts`. La racine correspond au chemin exact `/`. Les autres clés sont des préfixes (`/reserver` couvre `/reserver/…`). Le reste prend `themeParDefaut`. Tant que la palette des autres pages n’est pas confirmée, le défaut est Labo. Clair est prêt.

Le pied force `data-theme="labo"` : il reste sombre sur une page claire.

Les polices (Barlow, Barlow Condensed, JetBrains Mono) sont chargées par `next/font` et auto-hébergées. Pas d’import Google Fonts.

## Composer une page

1. La page appelle `contenu()`.
2. Elle charge les données (ou l’état « Supabase en pause ») dans `lib/`, jamais dans un bloc.
3. Elle rend une liste de blocs, chacun avec son objet `content`.
4. `scripts/check-tokens.mjs` refuse un hex, un `rgb`, un rayon en px ou un nom de police hors de `themes/` (le catalogue peut porter des teintes de coloris).

## Créer un thème ou une marque

1. Copier `app/themes/clair.css`. Remplacer les valeurs. Garder tous les noms.
2. Copier `app/content/club-ligne/` vers `app/content/<marque>/`. Changer les textes, les images, le catalogue. Ne pas inventer un prix.
3. Enregistrer le dossier dans `app/lib/content.ts`.
4. Poser `SITE_ID` et `themesParRoute`.
5. Lancer `node scripts/check-tokens.mjs`, `npm run lint --prefix app`, `npm run typecheck --prefix app`, `npm test --prefix app`, puis les tests Playwright à la racine.

Les blocs sont prévus pour un futur `npx shadcn add @decode/<bloc>`. Le registre n’est pas branché. L’exemple est dans `app/components.registry.example.jsonc`. Le jeton `DECODE_UI_TOKEN` ne va pas dans git.

## Sécurité

Les en-têtes (CSP avec nonce, HSTS, nosniff, referrer, permissions, `frame-ancestors 'none'`) sont posés dans `app/proxy.ts`. La clé publique préférée est `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. La clé anon ne sert que de repli. La session serveur passe par `getClaims()` (signature vérifiée ; appel Auth si la clé est encore symétrique). Pas de `getSession()` côté serveur. Les saisies passent par zod dans `app/lib/validation.ts`. Pas de clé service dans ce lot.
