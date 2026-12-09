import Image from "next/image";
import Link from "next/link";
import styles from "./hero-photo.module.css";

export type HeroContent = {
  src: string;
  alt: string;
  etiquette: string;
  kicker: string;
  titre: string;
  sousTitre: string;
  primaire: { href: string; label: string };
  secondaire: { href: string; label: string } | null;
  variant?: "accueil" | "salle";
  depart: null | {
    href: string;
    libelle: string;
    date: string;
    heure: string;
    dateTime: string;
    seance: string;
    detail: string;
  };
};

export function HeroPhoto({ content }: { content: HeroContent }) {
  return (
    <section className={content.variant === "salle" ? `${styles.hero} ${styles.salle}` : styles.hero}>
      <div className={styles.photo}>
        <Image src={content.src} alt={content.alt} fill priority sizes="100vw" />
        <div className={styles.scrim} />
        <span className={styles.gen}>{content.etiquette}</span>
      </div>
      <div className={styles.bas}>
        <div className={styles.intro}>
          <div className={styles.kicker}>{content.kicker}</div>
          <h1>{content.titre}</h1>
          {content.sousTitre ? <p>{content.sousTitre}</p> : null}
          <div className={styles.actions}>
            <Link className={styles.primaire} href={content.primaire.href}>
              {content.primaire.label}
            </Link>
            {content.secondaire ? (
              <Link className={styles.fantome} href={content.secondaire.href}>
                {content.secondaire.label}
              </Link>
            ) : null}
          </div>
        </div>
        {content.depart ? (
          <Link className={styles.depart} href={content.depart.href}>
            <div className={styles.kicker}>
              <span>{content.depart.libelle}</span>
              <span>{content.depart.date}</span>
            </div>
            <time className={styles.heure} dateTime={content.depart.dateTime}>
              {content.depart.heure}
            </time>
            <div className={styles.bot}>
              <b>{content.depart.seance}</b>
              <span>{content.depart.detail}</span>
            </div>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
