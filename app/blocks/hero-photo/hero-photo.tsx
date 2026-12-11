import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./hero-photo.module.css";

export type HeroContent = {
  src: string;
  alt: string;
  kicker: string;
  titre: string;
  sousTitre: string;
  primaire: { href: string; label: string } | null;
  secondaire: { href: string; label: string } | null;
  variant?: "accueil" | "salle" | "planning";
  depart: null | {
    href: string;
    libelle: string;
    date: string;
    heure: string;
    dateTime: string;
    seance: string;
    detail: string;
  };
  annonce?: { kicker: string; contenu: ReactNode } | null;
};

export function HeroPhoto({ content }: { content: HeroContent }) {
  const variante = content.variant === "salle" ? styles.salle : content.variant === "planning" ? styles.planning : "";
  return (
    <section className={variante ? `${styles.hero} ${variante}` : styles.hero} data-testid={content.variant === "planning" ? "hero-planning" : undefined}>
      <div className={styles.photo}>
        <Image src={content.src} alt={content.alt} fill priority sizes="100vw" />
        <div className={styles.scrim} />
      </div>
      <div className={styles.bas}>
        <div className={styles.intro}>
          <div className={styles.kicker}>{content.kicker}</div>
          <h1>{content.titre}</h1>
          {content.sousTitre ? <p>{content.sousTitre}</p> : null}
          {content.primaire || content.secondaire ? (
            <div className={styles.actions}>
              {content.primaire ? (
                <Link className={styles.primaire} href={content.primaire.href}>
                  {content.primaire.label}
                </Link>
              ) : null}
              {content.secondaire ? (
                <Link className={styles.fantome} href={content.secondaire.href}>
                  {content.secondaire.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
        {content.depart ? (
          <Link className={styles.depart} href={content.depart.href} data-testid="prochain-depart">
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
        ) : content.annonce ? (
          <div className={styles.annonce} data-testid="prochain-depart">
            <div className={styles.kicker}>{content.annonce.kicker}</div>
            {content.annonce.contenu}
          </div>
        ) : null}
      </div>
    </section>
  );
}
