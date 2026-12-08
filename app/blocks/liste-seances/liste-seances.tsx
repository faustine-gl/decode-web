import Link from "next/link";
import styles from "./liste-seances.module.css";

export type LigneSeance = {
  id: string;
  heure: string;
  titre: string;
  detail: string;
  type: string;
  niveau: number;
  places: string;
  href: string | null;
  bientot: string | null;
  complet: boolean;
  reserver: string;
  completLibelle: string;
};

export type GroupeSeances = {
  id: string;
  titre: string;
  date: string;
  lignes: LigneSeance[];
};

export function ListeSeances({ groupes, variant = "grande" }: { groupes: GroupeSeances[]; variant?: "grande" | "dense" }) {
  return (
    <div data-variant={variant}>
      {groupes.map((groupe) => (
        <div className={styles.jour} key={groupe.id}>
          <h3>
            {groupe.titre}
            <span>{groupe.date}</span>
          </h3>
          <ul className={styles.seances}>
            {groupe.lignes.map((ligne) => (
              <li className={ligne.complet ? `${styles.ligne} ${styles.complet}` : styles.ligne} key={ligne.id}>
                <time className={styles.heure}>{ligne.heure}</time>
                <div className={styles.titre}>
                  <b>{ligne.titre}</b>
                  <span>{ligne.detail}</span>
                </div>
                <span className={styles.type}>{ligne.type}</span>
                <div className={styles.niv}>
                  {[1, 2, 3].map((cran) => (
                    <i key={cran} className={cran <= ligne.niveau ? styles.plein : undefined} />
                  ))}
                  <span>{`niveau\u00a0${ligne.niveau}`}</span>
                </div>
                <span className={styles.places}>{ligne.places}</span>
                {ligne.complet ? (
                  <span className={styles.inactif} aria-disabled="true">
                    {ligne.completLibelle}
                  </span>
                ) : ligne.href ? (
                  <Link className={styles.bouton} href={ligne.href}>
                    {ligne.reserver}
                  </Link>
                ) : (
                  <span className={styles.bientot} data-testid="reservation-bientot">
                    {ligne.bientot}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
