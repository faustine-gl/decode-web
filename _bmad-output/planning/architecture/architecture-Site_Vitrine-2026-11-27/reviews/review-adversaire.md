# Revue adversaire — colonne après resserrement

Date : 2026-11-27
Document lu : `ARCHITECTURE-SPINE.md` seul
Lentille : deux unités un cran en dessous, chacune obéissant à chaque AD à la lettre, qui se contredisent encore. Un souhait de détail n'est pas un trou.

## Verdict

**passe**

Trous restants : aucun.

## Ce qui a été reconstruit

Unités descendues du schéma : habit, pages, compte, port créneau, port vente. Chaque essai leur fait respecter AD-1 à AD-6 en même temps. Aucun couple ne diverge sur un fait partagé que le document exige.

## Essais qui ne font plus choc

1. **Clé vide contre lien pas encore né (AD-4, AD-6).** Une vente qui écrit `reservationId` vide est un achat immédiat, et cet achat n'est pas lu comme un créneau. La mise de côté pour un créneau ne peut donc pas utiliser la clé vide comme attente. Les deux unités conformes font la même chose : la réservation existe, puis la vente copie sa clé. Le corps du créneau reste dehors. Le créneau ne stocke pas l'objet.

2. **Qui écrit `compteId` (AD-2, AD-6).** Le compte existe avant de réserver et garde l'e-mail et le mot de passe. Le port créneau est le seul à écrire `compteId`, le début, la fin et le statut sur la ligne du créneau. Le port vente n'écrit pas cette ligne. Une unité qui ferait naître `compteId` seulement au moment de tenir contredit AD-2. Elle n'est pas conforme. Le couple conforme se rejoint.

3. **Prix de l'achat immédiat (AD-3, AD-6).** Garder soustrait les deux copies prises à la mise de côté. L'ordre est fixé : copie de l'objet moins copie du prêt, en centimes. L'achat immédiat écrit les mêmes champs, avec la clé vide, et n'appelle pas clore. Rendre et garder appellent clore, donc l'achat immédiat n'est pas un garder déguisé. Le paiement et la carte sont hors de ce document. Aucune unité exigée ne lit un second montant. Les deux lectures stockent le même enregistrement.

4. **Plusieurs ventes pour une même clé (AD-3, AD-4).** Le cas exigé est un objet mis de côté, puis garder qui soustrait les deux copies de cette vente. Une seconde vente n'est demandée par aucune règle. Les deux lectures donnent le même résultat sur le cas exigé.

5. **Quatrième prise (AD-1, AD-5).** Les prises sont exactement compte, créneau, vente. `creneau` est toujours allumé, `vente` est allumé ou éteint. Une unité qui ajoute une prise n'obéit pas à AD-1. AD-5 ne lui donne pas d'écran aujourd'hui : on construit la réservation et la vente. Pas deux unités conformes.

6. **Mots du statut (AD-6).** Le port créneau est le seul à écrire le statut. Les pages appellent tenir et clore. La vente n'écrit pas le statut et ne réécrit pas la ligne. Aucune unité conforme n'a à relire le vocabulaire du statut pour finir le geste.

7. **Habit fermé (AD-1, AD-3).** `nom`, `textes` (dictionnaire de chaînes), `photos` (dictionnaire d'adresses), `nomCreneau`, `nomObjet` (libellés, pas des clés), `modules`. Rien d'autre ne passe. Pas de prix dans l'habit ni dans le créneau. Le moteur ne teste pas le nom du thème. Deux paquets conformes, vente allumée ou éteinte, passent par le même moteur. Le thème sans vente réserve jusqu'au bout sans objet, sans rendre, sans garder.
