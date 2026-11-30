# 01 — Réserver une séance et tester une paire

Brouillon dépassé. La source est `_bmad-output/planning/epics.md`. Ne pas coder depuis ce fichier.

1. **Geste et inverse** — Réserver une séance avec prénom, e-mail, pointure et modèle. Inverse : annuler cette réservation depuis « mes séances ». Après la séance, rendre la paire, ou la garder (le prix du prêt est déduit). Inverse de garder : rendre.
2. **Icône** — sans interface. Boutons en mots.
3. **Couleur** — jetons `--paper`, `--ink`, `--signal`, `--line`, `--muted`. Aucune couleur en dur dans les écrans.
4. **Hover et états** — survol des boutons et des lignes. Vide : aucune séance. Erreur : e-mail invalide, plus de paire dans cette pointure, séance complète. Désactivé : séance complète, ou décision avant la fin de la séance.
5. **Test** — Playwright : réserver puis annuler. Avec l’e-mail membre, garder une paire déjà due et voir le prix déduit. Rendre retire la décision d’achat.
