import Image from "next/image";
import Link from "next/link";
import { Etat } from "@/blocks/etat/etat";
import styles from "./grille-produits.module.css";

export type CarteProduit = {
  slug: string;
  nom: string;
  usage: string;
  prix: string;
  image: { src: string; alt: string };
  href: string;
};

export function GrilleProduits({ cartes, vide }: { cartes: readonly CarteProduit[]; vide: string }) {
  if (cartes.length === 0) return <Etat message={vide} />;
  return (
    <div className={styles.grille}>
      {cartes.map((carte) => (
        <article key={carte.slug}>
          <Link className={styles.photo} href={carte.href}>
            <Image src={carte.image.src} alt={carte.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" />
          </Link>
          <div className={styles.ligne}>
            <h2>
              <Link href={carte.href}>{carte.nom}</Link>
            </h2>
            <p className={styles.prix}>{carte.prix}</p>
          </div>
          <p className={styles.usage}>{carte.usage}</p>
        </article>
      ))}
    </div>
  );
}
