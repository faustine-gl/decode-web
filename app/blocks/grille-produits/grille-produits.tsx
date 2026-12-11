import Image from "next/image";
import Link from "next/link";
import { Etat } from "@/blocks/etat/etat";
import styles from "./grille-produits.module.css";

export type CarteProduit = {
  slug: string;
  nom: string;
  accroche: string;
  prix: string;
  location: string;
  image: { src: string; alt: string };
  halo: string;
  pastilles: { cle: string; nom: string; href: string }[];
  href: string;
  louer: string;
  acheter: string;
};

export function GrilleProduits({ cartes, vide }: { cartes: readonly CarteProduit[]; vide: string }) {
  if (cartes.length === 0) return <Etat message={vide} />;
  return (
    <div className={styles.grille}>
      {cartes.map((carte) => (
        <article key={carte.slug}>
          <Link className={styles.photo} href={carte.href} data-halo={carte.halo}>
            <Image src={carte.image.src} alt={carte.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" />
          </Link>
          <div className={styles.corps}>
            <div className={styles.kicker}>{carte.accroche}</div>
            <h2>
              <Link href={carte.href}>{carte.nom}</Link>
            </h2>
            <p className={styles.prix}>{carte.prix}</p>
            <p className={styles.location}>{carte.location}</p>
            <ul className={styles.pastilles}>
              {carte.pastilles.map((pastille) => (
                <li key={pastille.cle}>
                  <Link href={pastille.href} data-pastille={pastille.cle} aria-label={pastille.nom} />
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <Link className={styles.primaire} href={carte.href}>
                {carte.louer}
              </Link>
              <Link className={styles.secondaire} href={carte.href}>
                {carte.acheter}
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
