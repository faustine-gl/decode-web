import Link from "next/link";
import { Etat } from "@/blocks/etat/etat";
import { HeroPhoto } from "@/blocks/hero-photo/hero-photo";
import { ListeSeances, type GroupeSeances } from "@/blocks/liste-seances/liste-seances";
import { PlanTapis } from "@/blocks/plan-tapis/plan-tapis";
import { Recapitulatif } from "@/blocks/recapitulatif/recapitulatif";
import { contenu } from "@/lib/content";
import { cleJour, heureParis, jourLong } from "@/lib/dates";
import { lireAgenda, type SeanceVue } from "@/lib/agenda";
import { actionLigne } from "@/lib/ligne-seance";
import { grille } from "@/lib/tapis";
import styles from "./accueil.module.css";

function libelleJour(iso: string, aujourdHui: string, demain: string) {
  const cle = cleJour(iso);
  const maintenant = cleJour(new Date().toISOString());
  const suivant = new Date();
  suivant.setDate(suivant.getDate() + 1);
  if (cle === maintenant) return aujourdHui;
  if (cle === cleJour(suivant.toISOString())) return demain;
  const long = jourLong(iso);
  return long.charAt(0).toUpperCase() + long.slice(1);
}

function groupes(seances: SeanceVue[], textes: ReturnType<typeof contenu>["textes"]): GroupeSeances[] {
  const map = new Map<string, GroupeSeances>();
  for (const seance of seances) {
    const cle = cleJour(seance.debut);
    const reste = Math.max(seance.capacite - seance.prises, 0);
    const action = actionLigne(seance, { reserver: textes.accueil.reserverCourt, bientot: textes.accueil.bientot });
    const ligne = {
      id: seance.id,
      heure: heureParis(seance.debut),
      titre: seance.titre,
      detail: `Coach ${seance.coach} · ${seance.dureeMin} min`,
      type: textes.types[seance.type],
      niveau: seance.niveau,
      places: seance.avecTapis ? `${reste} tapis` : `${reste} places`,
      href: action.href,
      bientot: action.bientot,
      complet: reste <= 0,
      reserver: action.reserver,
      completLibelle: textes.accueil.complet,
    };
    const groupe = map.get(cle);
    if (groupe) groupe.lignes.push(ligne);
    else {
      map.set(cle, {
        id: cle,
        titre: libelleJour(seance.debut, textes.accueil.aujourdHui, textes.accueil.demain),
        date: jourLong(seance.debut),
        lignes: [ligne],
      });
    }
  }
  return [...map.values()];
}

export default async function Accueil() {
  const { textes } = contenu();
  const agenda = await lireAgenda();
  const prochaine = agenda.etat === "ok" ? agenda.prochaine : null;
  const plan = prochaine ? grille(prochaine, null) : null;

  return (
    <main>
      <HeroPhoto
        content={{
          src: "/photos/hero-accueil.jpg",
          alt: textes.accueil.photoAlt,
          etiquette: textes.commun.imageFictive,
          kicker: textes.accueil.kicker,
          titre: textes.accueil.titre,
          sousTitre: textes.accueil.sousTitre,
          primaire: { href: "#plan", label: textes.accueil.reserver },
          secondaire: { href: "/salle", label: textes.accueil.salle },
          depart:
            prochaine && plan
              ? {
                  href: "#plan",
                  libelle: textes.accueil.prochain,
                  date: jourLong(prochaine.debut),
                  heure: heureParis(prochaine.debut),
                  dateTime: prochaine.debut,
                  seance: prochaine.titre,
                  detail: `Coach ${prochaine.coach} · niveau\u00a0${prochaine.niveau} · ${plan.libres} tapis libres`,
                }
              : null,
        }}
      />
      <section className={styles.section} id="plan">
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.planKicker}</div>
            <h2>{textes.accueil.planTitre}</h2>
          </div>
          <p>{textes.accueil.planTexte}</p>
        </div>
        {agenda.etat !== "ok" || !prochaine || !plan ? (
          <Etat message={agenda.etat === "erreur" ? textes.commun.erreur : textes.commun.pause} />
        ) : (
          <form className={styles.resa} action={`/reserver/${prochaine.id}`} method="get">
            <PlanTapis
              content={{
                fenetres: textes.accueil.fenetres,
                entree: textes.accueil.entree,
                vestiaires: textes.accueil.vestiaires,
                coach: `${textes.accueil.coach} ${prochaine.coach}`,
                libre: textes.accueil.libre,
                pris: textes.accueil.pris,
                votreChoix: textes.accueil.votreChoix,
                compte: `${plan.libres} libres sur ${prochaine.capacite}`,
                tapis: plan.tapis,
                choisi: plan.choisi,
              }}
            />
            <Recapitulatif
              content={{
                kicker: textes.accueil.votreDepart,
                titre: "Tapis",
                quand: `${jourLong(prochaine.debut)} à ${heureParis(prochaine.debut)}`,
                lignes: [
                  { label: textes.accueil.seance, valeur: prochaine.titre },
                  { label: textes.accueil.coach, valeur: prochaine.coach },
                  { label: textes.accueil.duree, valeur: `${prochaine.dureeMin} min` },
                  { label: textes.accueil.niveauMot, valeur: `${prochaine.niveau} sur 3` },
                  { label: textes.accueil.paire, valeur: textes.accueil.paireOption },
                ],
                action: textes.accueil.reserverTapis,
                note: textes.commun.demoPaiement,
                afficheTapis: true,
              }}
            />
          </form>
        )}
        <p className={styles.note}>{textes.accueil.noteTapis}</p>
      </section>
      <section className={`${styles.section} ${styles.semaine}`}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.semaineKicker}</div>
            <h2>{textes.accueil.semaineTitre}</h2>
          </div>
          <p>{textes.accueil.semaineTexte}</p>
        </div>
        {agenda.etat === "ok" ? (
          agenda.seances.length === 0 ? (
            <Etat message={textes.commun.vide} />
          ) : (
            <ListeSeances groupes={groupes(agenda.seances, textes)} />
          )
        ) : (
          <Etat message={agenda.etat === "erreur" ? textes.commun.erreur : textes.commun.pause} />
        )}
        <Link className={styles.plus} href="/planning">
          {textes.accueil.planning}
        </Link>
      </section>
    </main>
  );
}
