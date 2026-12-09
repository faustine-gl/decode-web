import Link from "next/link";
import { CartesCoachs } from "@/blocks/cartes-coachs/cartes-coachs";
import { CartesTypes } from "@/blocks/cartes-types/cartes-types";
import { Etat } from "@/blocks/etat/etat";
import { HeroPhoto } from "@/blocks/hero-photo/hero-photo";
import { ListeSeances, type GroupeSeances } from "@/blocks/liste-seances/liste-seances";
import { contenu } from "@/lib/content";
import { ajouterJours, cleJour } from "@/lib/dates";
import { lireAgenda } from "@/lib/agenda";
import { ligneDepuis } from "@/lib/ligne-seance";
import styles from "./salle.module.css";

export default async function Salle() {
  const { textes, coachs } = contenu();
  const agenda = await lireAgenda();
  const aujourdhui = cleJour(new Date().toISOString());
  const demain = ajouterJours(aujourdhui, 1);
  const lignes =
    agenda.etat === "ok"
      ? agenda.seances.slice(0, 5).map((seance) => {
          const cle = cleJour(seance.debut);
          const prefixe = cle === aujourdhui ? textes.salle.auj : cle === demain ? textes.salle.dem : cle.slice(8);
          return ligneDepuis(seance, {
            types: textes.types,
            reserver: textes.accueil.reserverCourt,
            bientot: textes.accueil.bientot,
            complet: textes.accueil.complet,
            coach: textes.accueil.coach,
          }, { prefixe });
        })
      : [];
  const groupes: GroupeSeances[] = lignes.length ? [{ id: "seances", titre: "", date: "", lignes }] : [];

  return (
    <main>
      <HeroPhoto
        content={{
          src: "/photos/photo-recuperation.jpg",
          alt: textes.salle.photoAlt,
          etiquette: textes.commun.imageFictive,
          kicker: textes.salle.kicker,
          titre: textes.salle.titre,
          sousTitre: "",
          primaire: { href: "#seances", label: textes.salle.reserver },
          secondaire: null,
          variant: "salle",
          depart: null,
        }}
      />
      <section className={styles.section} id="seances">
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.salle.seancesKicker}</div>
            <h2>{textes.salle.seancesTitre}</h2>
          </div>
          <p>{textes.salle.seancesTexte}</p>
        </div>
        {agenda.etat !== "ok" ? (
          <Etat message={agenda.etat === "pause" ? textes.commun.pause : textes.commun.erreur} />
        ) : lignes.length === 0 ? (
          <Etat message={textes.commun.vide} />
        ) : (
          <ListeSeances groupes={groupes} />
        )}
        <Link className={styles.plus} href="/planning">
          {textes.salle.planning}
        </Link>
      </section>
      <section className={`${styles.section} ${styles.alt}`}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.salle.faconsKicker}</div>
            <h2>{textes.salle.faconsTitre}</h2>
          </div>
        </div>
        <CartesTypes
          content={{
            photo: { src: "/photos/photo-seance-hybride.jpg", alt: textes.salle.photoPlateauAlt, etiquette: textes.commun.imageFictive },
            cartes: textes.salle.cours,
          }}
        />
      </section>
      <section className={styles.section}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.salle.coachsKicker}</div>
            <h2>{textes.salle.coachsTitre}</h2>
          </div>
        </div>
        <CartesCoachs coachs={coachs} />
      </section>
    </main>
  );
}
