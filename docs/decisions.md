# Décisions

<!-- Une ligne par décision, la plus récente en bas. Seule la propriétaire du projet écrit ici.
     Format : AAAA-MM-JJ — décision — pourquoi — ce qu'on abandonne (source : lien Notion du weekly si besoin)
     Lignes clés : « DIRECTION CHOISIE : … », « AVIS : continuer|ajuster|tout changer — raisons », « BRIEF VALIDÉ », « MAQUETTES LOT N VALIDÉES », « LOT N FINI », « BRIEF ROUVERT : … » -->

<!-- Les lignes ci-dessous sont reportées depuis la Page de cadrage du 1er décembre 2026. La propriétaire du projet les relit et les confirme en validant cette PR. -->

- 2026-12-01 — AVIS : ajuster — l'idée des coulisses est bonne et rare, mais une vitrine de 28 technos dans une seule démo coûte trop cher, casse souvent et montre une agence qui empile les outils — on abandonne le catalogue complet branché
- 2026-12-01 — DIRECTION CHOISIE : problème → démo vivante (5 scénarios Club Ligne avec coulisses), avec un CTA 30 minutes — un dirigeant de PME achète un résultat, pas une liste d'outils — on abandonne « la stack en vrai »
- 2026-12-01 — La boutique entre dans la V1, avec Medusa sur Medusa Cloud — c'est le scénario 2 — on abandonne le prêt de chaussures (au parking)
- 2026-12-01 — On repart des maquettes : le code `web/` n'est pas repris — il a été écrit avant les maquettes — on abandonne `web/`
- 2026-12-01 — Pas de Power Automate : n8n le remplace — n8n est gratuit en auto-hébergé — Power Automate devient une fiche
- 2026-12-01 — Budget : Medusa Cloud à 29 $ par mois, tout le reste en gratuit — pas d'autre budget pour l'instant — on abandonne les offres payantes (Vercel Pro, n8n Cloud…) jusqu'à nouvelle décision
- 2026-12-01 — Hébergement : Vercel Hobby pour démarrer — gratuit et simple — usage commercial à revoir au lot budget (Pro ou migration)
- 2026-12-01 — Stack branchée : Next.js, Medusa + Medusa Cloud, Sanity, Resend, n8n, Supabase, Docker, sur Vercel Hobby. Ce qui est montré dans la démo est branché pour de vrai, le reste est en fiche sur la page stack — 7 outils qu'une personne seule peut tenir — remplace la décision « toutes les technos branchées »
- 2026-12-01 — Pas d'offres ni de cas client nommé en V1 — Decode ne vend rien pour l'instant, et le client n'est pas cité — on abandonne les 3 offres, les prix d'appel et le cas nommé (cas anonymisé ou retiré, à trancher)
- 2026-12-01 — Le site est une vitrine et une démo technique ; la vente se fera par le site de l'agence, et la vitrine sera peut-être achetée ensuite — d'où ni offres ni cas client nommé — on abandonne l'idée d'un site commercial
- 2026-12-01 — Prise de rendez-vous : créneaux faits maison avec Supabase et n8n, au lot 3 — pour apprendre à la mettre en place — on abandonne Google Agenda et Cal.com
- 2026-12-01 — Pas de cas client sur le site, retiré.
- 2026-12-01 — Jusqu'au 11 décembre, personne ne fournit de prix. Les maquettes de cette vitrine n'ont pas de montant : les offres restent au parking, pour le site de l'agence le jour où Decode vendra — Faustine ne les fixe pas — on n'ajoute pas trois offres au lot 0
- 2026-12-01 — BRIEF VALIDÉ — la propriétaire confirme le brief du 1er décembre — on ne revient pas au cadrage du 27 novembre pour le périmètre
- 2026-12-01 — TEXTES VALIDÉS — la propriétaire confirme la promesse, les cinq scénarios et la méthode en quatre étapes — aucun prix, aucune offre, aucun client nommé
- 2026-12-01 — Chaque message ou rapport à Faustine se termine par « Prochaines étapes » (1 à 3 actions, qui les fait, quelle story ; sinon « Aucune prochaine étape pour l'instant » et pourquoi) — pour que la suite soit toujours explicite — on abandonne les comptes rendus sans suite
- 2026-12-02 — Reconstruction sur les versions tenues : Node 24, Next.js 16 (routeur App), React 19, Medusa 2 en Docker local, Sanity 6, Supabase, Resend, n8n 2 en Docker, Playwright — pour ne pas bâtir sur une techno déjà en fin de course — on abandonne Medusa v1, Medusa Cloud à 29 $, Sanity v2, le routeur Pages pour la nouvelle app, et Node 22 comme cible. Le brief, les textes et les stories restent la source du quoi. `web/` reste abandonné. L'app neuve est dans `app/`.
- 2026-12-03 — BRIEF ROUVERT : le rendez-vous de 30 minutes — la vente se fait sur le site de l'agence, pas sur la vitrine — on ne rouvre pas le reste du brief
- 2026-12-03 — Le rendez-vous de 30 minutes et la vente ne sont pas sur la vitrine. Ils se font sur le site de l'agence — la vitrine montre le problème, la démo Club Ligne et les coulisses — on abandonne le bouton « Réserver 30 minutes », les trois étapes du créneau, l'étape 4 de la méthode, et la prise de rendez-vous faite maison (L3-7). Réserver une séance dans Club Ligne reste : c'est la démo.
- 2026-12-03 — IDÉE REVALIDÉE : le site montre à un dirigeant de PME son problème réglé sous ses yeux, dans le club fictif Club Ligne, puis les coulisses. Le rendez-vous et la vente se font sur le site de l'agence, pas ici — relecture depuis la base — on ne reprend pas les autres « validé » tant qu'ils n'ont pas été relus
- 2026-12-03 — LIMITES REVALIDÉES : on ne montre que les outils de la démo, le reste a une fiche. Club Ligne et la boutique sont fictifs, le paiement aussi. Pas d'offres, pas de prix, pas de client nommé — relecture depuis la base — on n'ajoute pas la vente sur la vitrine
- 2026-12-03 — BRIEF ROUVERT : les pages agence — l'accueil, la méthode, les outils, les fiches et le contact sont le site de l'agence, pas cette vitrine — on construit la vitrine : plusieurs déguisements, les coulisses par-dessus. Club Ligne est le déguisement qu'on construit.
- 2026-12-03 — IDÉE REVALIDÉE : on construit la vitrine. Elle peut porter plusieurs déguisements. Club Ligne est celui qu'on construit. Les coulisses se mettent par-dessus. L'accueil, la méthode, les outils, les fiches et le contact sont le site de l'agence — relecture depuis la base — on n'ajoute pas ces pages ici
- 2026-12-03 — La vitrine se visite comme une vraie plateforme. Le visiteur se balade librement dans le déguisement — Club Ligne a un planning, des séances, une boutique — on abandonne l'entrée « Choisir un scénario ». Les cinq situations restent ce que la plateforme sait faire, pas un menu pour les lancer.
- 2026-12-03 — L'arrivée dépend du compte. Quelqu'un qui n'est pas connecté voit une page d'accueil de salle. Quelqu'un de connecté voit ses séances, ou une page d'accueil à lui — on abandonne une porte unique, le planning pour tout le monde, et l'état « Membre de démo » affiché d'office.
- 2026-12-03 — La page d'une personne connectée mélange les deux : sa prochaine séance, et en dessous les séances encore possibles — on abandonne une liste seule, et un accueil personnalisé sans ses séances.
- 2026-12-03 — La page de quelqu'un qui n'est pas connecté : le nom du club, la photo de la salle, les prochaines séances visibles sans compte, et un moyen d'entrer — on n'y met pas la promesse de l'agence, ni les scénarios, ni un prix.
- 2026-12-03 — « Découvrir nos offres » ouvre les formules de Club Ligne. Les offres de Decode restent sur le site de l'agence. Aucun prix.
- 2026-12-03 — Le concept de Club Ligne est l'essai de baskets pendant le cours — c'est le déguisement — on reprend le prêt de chaussures sorti au parking le 2026-12-01. Les formules suivent le marché, sans prix : séance d'essai, carte de séances, abonnement. Chaque formule inclut une paire pendant le cours.
- 2026-12-03 — Le cours se fait sans paire. Essayer une paire pendant le cours est une option en plus — on abandonne l'idée que chaque formule inclut une paire.
- 2026-12-03 — L'option se choisit sur la séance, dans les deux sens : prendre une paire, ou ne pas en prendre, y compris après la réservation tant que le cours n'a pas commencé — on ne la met pas dans la formule.
- 2026-12-03 — La porte de Club Ligne est la page de salle — on abandonne le menu « Choisir un scénario » comme entrée. Le choix sur la séance est relu.
- 2026-12-03 — Quelqu'un de connecté arrive sur sa prochaine séance, puis les séances encore possibles — on abandonne le planning comme page d'arrivée du membre.
- 2026-12-03 — Sur la séance confirmée : annuler, ou déplacer vers une autre séance. Garder la séance est le retour. La place ancienne revient. La paire suit le déplacement.
- 2026-12-03 — Les coulisses se regardent après — la page de salle, la page connectée et la gestion de séance sont relues d'abord — on ne les ouvre pas maintenant.
- 2026-12-03 — La boutique reste dans Club Ligne. Sur une fiche, on loue ou on achète, sans prix — on n'enlève pas la boutique. Le paiement de la démo reste fictif.
- 2026-12-03 — La location est pour le prochain cours — c'est l'essai pendant le cours — on ne la traite pas comme une paire emportée. La location sur une durée n'est pas tranchée.
- 2026-12-03 — La location sur une durée reste dehors — ce n'est pas l'essai pendant le cours — on ne l'ajoute pas à cette vitrine.
- 2026-12-03 — Se connecter ouvre une simulation : un e-mail déjà connu entre, sans mot de passe. Un e-mail inconnu reste dehors — lea@ligne.club est le compte de démo — on n'entre plus directement sur la page du membre.
- 2026-12-03 — PAGE DE CONNEXION RELUE — l'e-mail connu entre, l'e-mail inconnu reste dehors, Retour ramène à la salle.
- 2026-12-03 — Le Planning reste la page où l'on réserve une séance — la page d'arrivée montre la prochaine séance et les séances possibles, elle ne remplace pas le Planning.
- 2026-12-03 — Club Ligne a un backoffice, à côté du site du membre — les coulisses restent le journal des outils, pour plus tard — on ne les confond pas. Le premier écran n'est pas encore dessiné.
- 2026-12-03 — Le backoffice de la salle : les séances (inscrits, déplacer, annuler) et les commandes Medusa, sans montant — salle@ligne.club entre ici, lea@ligne.club reste membre — on ne prend pas la caisse, la liste d'attente, l'appel, ni les rôles de bsport et Mindbody. Les séances sont Supabase. Les commandes sont Medusa.
- 2026-12-03 — La porte de Club Ligne est dans `app/` — la salle, les formules, la connexion — on abandonne l'accueil vide « promesse non publiée » comme page d'arrivée. `web/` ne bouge pas.
- 2026-12-03 — Le design de la maquette est rejeté. Les fonctionnalités relues restent — la suite visuelle est une bibliothèque de composants pour le site, pas un raffinement de cette maquette.
- 2026-12-04 — BRIEF ROUVERT : plusieurs déguisements — Faustine choisit le cadrage A — on ne rouvre pas le reste du brief
- 2026-12-04 — CADRAGE A — une seule démo jouable derrière le site de l'agence, fonctionnelle, avec de vraies stacks branchées — Club Ligne est cette démo — on abandonne plusieurs déguisements. La définition reportée depuis la pull request 11 est adaptée : un déguisement n'est plus un paquet interchangeable (mots, photos, modules allumés ou non) qu'on changerait pour un second métier. Le code n'en construit pas.
- 2026-12-04 — MAQUETTES LOT 0 : à refaire dans Figma, validation cible 9-11 déc 2026 — Faustine refait les maquettes — on n'écrit pas « MAQUETTES LOT 0 VALIDÉES ». Les maquettes HTML du dépôt ne font plus foi pour le design.
- 2026-12-04 — Club Ligne prend le même bleu Decode `#3D48FF` — une seule couleur d'action, pour l'agence et pour la démo — on abandonne un bleu différent pour le club. Le voile des coulisses se distingue autrement : fond sombre, JetBrains Mono, cadre. Fichier : https://www.figma.com/design/huP4VpVw12HC7HiQxF2CYP
- 2026-12-04 — Les photos du club fictif seront des images générées, marquées « fictives » — Club Ligne n'est pas un vrai club — on ne présente pas ces photos comme réelles
- 2026-12-04 — Les e-mails de confirmation et de rappel de rendez-vous sont supprimés — le rendez-vous se prend sur le site de l'agence depuis le 2026-12-03 — on ne les maquette pas et on ne les envoie pas depuis cette vitrine
