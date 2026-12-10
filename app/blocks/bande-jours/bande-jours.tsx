import Link from "next/link";
import styles from "./bande-jours.module.css";

export type JourLien = { id: string; href: string; nom: string; numero: string };

export function BandeJours({ jours, libelle }: { jours: JourLien[]; libelle: string }) {
  return (
    <nav className={styles.jours} aria-label={libelle}>
      {jours.map((jour, index) => (
        <Link key={jour.id} href={jour.href} scroll={false} aria-current={index === 0 ? "date" : undefined}>
          {jour.nom}
          <b>{jour.numero}</b>
        </Link>
      ))}
    </nav>
  );
}
