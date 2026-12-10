import Link from "next/link";
import styles from "./filtres-liens.module.css";

export type GroupeFiltres = {
  legende: string;
  liens: { href: string; label: string; courant: boolean }[];
};

export function FiltresLiens({ groupes }: { groupes: GroupeFiltres[] }) {
  return (
    <div className={styles.barre}>
      {groupes.map((groupe) => (
        <div className={styles.groupe} key={groupe.legende}>
          <span>{groupe.legende}</span>
          {groupe.liens.map((lien) => (
            <Link key={lien.href + lien.label} href={lien.href} scroll={false} aria-current={lien.courant ? "true" : undefined}>
              {lien.label}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
