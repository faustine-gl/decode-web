import Link from "next/link";
import styles from "./cartes-formules.module.css";

export type FormuleCarte = {
  id: string;
  nom: string;
  prix: string;
  unite: string;
  texte: string;
  href: string;
  action: string;
};

export function CartesFormules({ formules }: { formules: readonly FormuleCarte[] }) {
  return (
    <div className={styles.liste}>
      {formules.map((formule) => (
        <article key={formule.id}>
          <div>
            <h2>{formule.nom}</h2>
            <p>{formule.texte}</p>
          </div>
          <p className={styles.prix}>
            <b>{formule.prix}</b>
            <span>{formule.unite}</span>
          </p>
          <Link href={formule.href}>{formule.action}</Link>
        </article>
      ))}
    </div>
  );
}
