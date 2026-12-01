# L2-7 — Jouer la recette de la V1

<!-- Écrite le 2026-12-01 depuis l'intitulé de docs/lots.md. La recette vérifie le lot 2. Elle n'écrit pas dans decisions.md. -->

**Lot :** 2  **Dépend de :** L1-3, L1-4, L1-5, L2-1, L2-2, L2-3, L2-4, L2-5, L2-6  **Maquette :** les trois maquettes du lot 0, pour les écrans cités par les stories dont celle-ci dépend

## Le geste
Sur un téléphone, quelqu'un lit l'accueil, réserve, commande, écrit, puis défait la réservation et la commande.

## Critères de fin
- [ ] Le parcours ci-dessous passe dans `tests/parity/l2-7/recette-v1.spec.ts`
- [ ] Les écrans du parcours n'affichent ni montant, ni offre, ni cas client, ni Power Automate
- [ ] L'agent ne écrit pas le oui de la propriétaire dans `decisions.md`

## Jusqu'au bout
1. **Geste et inverse** — réserver puis annuler, commander puis annuler, envoyer un message (la ligne reste, comme en L2-5).
2. **Icône** — sans icône, celles des stories déjà jouées.
3. **Couleur** — les jetons déjà fixés. Ce parcours n'en ajoute pas.
4. **Hover et états** — le parcours joue l'état normal, viewport 390×780. Il ne refait pas chaque pause : elles sont dans les stories précédentes.
5. **Données** — le dépôt de L1-3 et le catalogue de L2-1. Horloge figée à 15:00 Europe/Paris le jour du dépôt. Compte : le membre de démo, identifiants hors dépôt.
6. **Test** — le fichier cité. S'il échoue, la V1 n'est pas présentable.

## Valeurs
Ordre du parcours :

1. `/` montre « Votre problème, réglé sous vos yeux. », les cinq douleurs, « Réserver 30 minutes » inactif.
2. `/methode` montre les quatre étapes de `docs/textes.md`.
3. Connexion du membre, puis `/demo`. Le scénario 1 ouvre le planning.
4. Réserver Sortie longue. Elle est dans mes séances. Le journal la montre en moins de 3 secondes, sans e-mail affiché. L'e-mail « Place confirmée — Sortie longue » arrive en moins d'une minute. Annuler : elle disparaît des écrans et du journal, l'e-mail « Place annulée — Sortie longue » part.
5. Le scénario 2 ouvre la boutique. Route, pointure 42. Commander. L'écran montre `CL-1042` si aucune commande n'a été passée avant ce parcours, la phrase « Paiement fictif, marqué payé, sans carte. », le stock 42 passe de 7 à 6. L'e-mail de commande arrive en moins d'une minute, sans montant. Les coulisses montrent ce stock. Annuler : le stock revient à 7. Pas d'e-mail d'annulation de commande.
6. `/contact` : nom, e-mail, message. Écran « C’est reçu. » L'accusé arrive. Un second envoi avec le champ `site_web` rempli montre le même écran et n'ajoute pas de ligne `prospects`.

Les textes visibles de ces écrans sont ceux de `docs/textes.md` et des stories L1 et L2. Rien d'autre.

Le oui de la propriétaire, puis la relecture du tuteur, closent le lot. Ils s'écrivent dans `decisions.md` par la propriétaire seule. Cette story s'arrête quand le test passe.

## Hors de cette story
Pas de rendez-vous, pas de page stack, pas de scénario 5, pas des workflows n8n, pas de prix, pas d'offre, pas de cas client.
