import Link from "next/link";
import styles from "./cartes-formules.module.css";

export type FormuleCarte = {
  id: string;
  kicker: string;
  nom: string;
  prix: string;
  unite: string;
  texte: string;
  points: readonly string[];
  href: string;
  action: string;
  principal: boolean;
};

export function CartesFormules({ formules }: { formules: readonly FormuleCarte[] }) {
  return (
    <div className={styles.trois}>
      {formules.map((formule) => (
        <article key={formule.id}>
          <div className={styles.kicker}>{formule.kicker}</div>
          <h2>{formule.nom}</h2>
          <p className={styles.prix}>
            {formule.prix} <span>{formule.unite}</span>
          </p>
          <p>{formule.texte}</p>
          <ul>
            {formule.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link className={formule.principal ? styles.primaire : styles.secondaire} href={formule.href}>
            {formule.action}
          </Link>
        </article>
      ))}
    </div>
  );
}
