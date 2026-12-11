import Image from "next/image";
import Link from "next/link";
import { Etat } from "@/blocks/etat/etat";
import { HeroPhoto } from "@/blocks/hero-photo/hero-photo";
import { contenu } from "@/lib/content";
import { heureParis, jourLong } from "@/lib/dates";
import { lireAgenda } from "@/lib/agenda";
import styles from "./accueil.module.css";

export default async function Accueil() {
  const { textes } = contenu();
  const agenda = await lireAgenda();
  const prochaine = agenda.etat === "ok" ? agenda.prochaine : null;

  return (
    <main>
      <HeroPhoto
        content={{
          src: "/photos/hero-accueil.jpg",
          alt: textes.accueil.photoAlt,
          kicker: textes.accueil.kicker,
          titre: textes.accueil.titre,
          sousTitre: textes.accueil.sousTitre,
          primaire: { href: "/planning", label: textes.accueil.reserver },
          secondaire: { href: "/salle", label: textes.accueil.salle },
          depart: null,
        }}
      />
      <section className={styles.section}>
        <div className={styles.concept}>
          <div>
            <div className={styles.kicker}>{textes.accueil.conceptKicker}</div>
            <h2>{textes.accueil.conceptTitre}</h2>
            <p>{textes.accueil.conceptTexte}</p>
            <p className={styles.note}>{textes.accueil.conceptPaire}</p>
            <div className={styles.liens}>
              <Link className={styles.plus} href="/salle">
                {textes.accueil.conceptSalle}
              </Link>
              <Link className={styles.plus} href="/formules">
                {textes.accueil.conceptFormules}
              </Link>
            </div>
          </div>
          <div className={styles.visuel}>
            <Image src="/photos/photo-seance-hybride.jpg" alt={textes.salle.photoPlateauAlt} fill sizes="(max-width: 768px) 100vw, 45vw" />
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.semaine}`}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.prochaineKicker}</div>
            <h2>{textes.accueil.prochaineTitre}</h2>
          </div>
          <p>{textes.accueil.prochaineTexte}</p>
        </div>
        {agenda.etat !== "ok" ? (
          <Etat message={agenda.etat === "erreur" ? textes.commun.erreur : textes.commun.pause} />
        ) : prochaine ? (
          <p className={styles.depart}>
            <Link href={`/reserver/${prochaine.id}`}>
              {heureParis(prochaine.debut)} · {prochaine.titre} · {textes.accueil.coach} {prochaine.coach} · {jourLong(prochaine.debut)}
            </Link>
          </p>
        ) : (
          <Etat message={textes.commun.vide} />
        )}
        <Link className={styles.plus} href="/planning">
          {textes.accueil.planning}
        </Link>
      </section>
    </main>
  );
}
