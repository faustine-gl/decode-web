import Image from "next/image";
import Link from "next/link";
import styles from "./rail-paires.module.css";

export type PaireVedette = {
  id: string;
  nom: string;
  href: string;
  src: string;
  alt: string;
};

export function RailPaires({ paires }: { paires: readonly PaireVedette[] }) {
  return (
    <ul className={styles.rail} role="list">
      {paires.map((paire) => (
        <li key={paire.id}>
          <Link href={paire.href}>
            <span className={styles.photo}>
              <Image src={paire.src} alt="" fill sizes="(max-width: 768px) 50vw, 25vw" />
            </span>
            <b>{paire.nom}</b>
          </Link>
        </li>
      ))}
    </ul>
  );
}
