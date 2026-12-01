# L2-5 — Envoyer le formulaire de contact

<!-- Écrite le 2026-12-01 depuis l'intitulé de docs/lots.md, la maquette agence et docs/architecture.md. Le CTA rendez-vous reste au lot 3. -->

**Lot :** 2  **Dépend de :** L1-2, L1-4  **Maquette :** `_bmad-output/planning/maquettes/agence/index.html` (contact, accusé)

## Le geste
Une personne écrit. Elle voit l'accusé tout de suite, et l'e-mail part.

## Critères de fin
- [ ] Un envoi accepté écrit une ligne `prospects` à `recu` et envoie l'accusé en moins d'une minute
- [ ] Le champ piège montre le même écran et n'écrit rien
- [ ] Le sixième envoi du jour, pour la même adresse IP, montre l'erreur et n'écrit rien

## Jusqu'au bout
1. **Geste et inverse** — « Envoyer » enregistre. Il n'y a pas d'écran pour retirer un message : la ligne acceptée reste. L'inverse prévu est le piège ou le refus : rien en base. « Retour à l’accueil » quitte l'accusé.
2. **Icône** — sans icône.
3. **Couleur** — jetons agence : `--paper`, `--card`, `--ink`, `--muted`, `--line`, `--cobalt`, `--cobalt-hover`.
4. **Hover et états** — principal : fond `--cobalt`, survol `--cobalt-hover`. Inactif tant que nom, e-mail ou message est vide. Erreur, y compris au-delà de la limite : « L’envoi n’aboutit pas. Rien n’est écrit. » Chargement : squelette. Pause Supabase : « Supabase est en pause. Le projet gratuit s’arrête après 7 jours sans activité. » et « Rien n’est écrit. » Le formulaire n'est plus là. Pause n8n : la bannière n8n, l'accusé part quand même. L'alerte Decode attend le lot 3.
5. **Données** — champs `nom`, `email`, `message`, piège `site_web`. Tables `prospects` et `limites`, colonnes de `docs/architecture.md`.
6. **Test** — `tests/parity/l2-5/contact.spec.ts` : envoi, écran « C’est reçu. », ligne `recu`, e-mail reçu, horodatage `accuse_envoye_le` posé. Piège : même écran, aucune ligne, aucun e-mail. Sixième envoi : erreur, le compteur reste 5.

## Valeurs
Chemin : `/contact`. Le header agence gagne le lien « Contact ». Après un envoi accepté ou un piège, la même adresse affiche : titre « C’est reçu. », phrase « Votre message est enregistré. Vous recevez l’accusé par e-mail. » Intro du formulaire : « Vous écrivez. Vous recevez un accusé tout de suite. » Le champ `site_web` est hors de l'écran (`tabindex="-1"`), comme la maquette.

Limite : 5 envois par adresse IP et par jour, en Europe/Paris, partagée avec le rendez-vous du lot 3. Le couple (`ip_hache`, `jour`) de `limites` est le seul compteur. `ip_hache` est le SHA-256 de l'adresse et du sel `IP_HASH_SALT`. L'adresse en clair n'est pas stockée. Le sel est une variable, sans valeur dans le dépôt. Un piège ne compte pas. Un refus au-delà de 5 ne compte pas.

E-mail, depuis Next.js, expéditeur `RESEND_FROM`, destinataire l'e-mail saisi :

- Objet : « Message enregistré »
- Corps : « Votre message est enregistré. »

`statut` reste `recu`. Le passage à `alerte_envoyee` est le workflow du lot 3. On n'envoie pas l'alerte à `DECODE_ALERT_EMAIL`.

## Hors de cette story
Pas de rendez-vous, pas de créneau, pas d'alerte prospect (L3-4). Pas de prix, pas d'offre.
