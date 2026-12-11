import Link from "next/link";
import { Monogramme } from "@/blocks/marque/monogramme";
import { cn } from "@/lib/utils";
import styles from "./entete.module.css";

export type Lien = { href: string; label: string };

export type EnteteContent = {
  marque: string;
  accueil: string;
  liens: readonly Lien[];
  reserver: Lien;
  connexion: Lien;
  mesSeances: Lien;
  deconnexion: string;
};

export type SessionAffichee = {
  email: string;
  prenom: string;
  initiale: string;
};

type Props = {
  content: EnteteContent;
  chemin: string;
  session: SessionAffichee | null;
  deconnexion: () => Promise<void>;
  variant?: "defaut" | "sur-photo";
  panier?: { href: string; label: string } | null;
};

function courant(chemin: string, href: string) {
  return chemin === href || (href !== "/" && chemin.startsWith(`${href}/`));
}

export function Entete({ content, chemin, session, deconnexion, variant = "defaut", panier = null }: Props) {
  return (
    <header
      className={cn(styles.top, variant === "sur-photo" ? styles.surPhoto : styles.fixe)}
      data-testid="entete"
    >
      <Link href={content.accueil} className={styles.logo}>
        <Monogramme className={styles.marque} />
        {content.marque}
      </Link>
      <nav aria-label="Principale" className={styles.nav}>
        {content.liens.map((lien) => (
          <Link key={lien.href} href={lien.href} aria-current={courant(chemin, lien.href) ? "page" : undefined}>
            {lien.label}
          </Link>
        ))}
        {session ? (
          <Link href={content.mesSeances.href} aria-current={courant(chemin, content.mesSeances.href) ? "page" : undefined}>
            {content.mesSeances.label}
          </Link>
        ) : (
          <Link className={styles.connexion} href={content.connexion.href} data-testid="login" aria-current={courant(chemin, content.connexion.href) ? "page" : undefined}>
            {content.connexion.label}
          </Link>
        )}
      </nav>
      {panier ? (
        <Link href={panier.href} className={styles.panier} data-testid="panier">
          {panier.label}
        </Link>
      ) : null}
      {session ? (
        <span className={styles.session}>
          <span className={styles.avatar} aria-hidden="true">
            {session.initiale}
          </span>
          <span data-testid="compte">{session.prenom}</span>
          <form action={deconnexion}>
            <button className={styles.deconnexion} type="submit" data-testid="deconnexion">
              {content.deconnexion}
            </button>
          </form>
        </span>
      ) : (
        <Link href={content.reserver.href} className={styles.bouton}>
          {content.reserver.label}
        </Link>
      )}
    </header>
  );
}
