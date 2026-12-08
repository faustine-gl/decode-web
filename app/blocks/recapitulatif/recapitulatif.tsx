import styles from "./recapitulatif.module.css";

export type RecapContent = {
  kicker: string;
  titre: string;
  quand: string;
  lignes: { label: string; valeur: string }[];
  action: string;
  note: string;
  afficheTapis: boolean;
};

export function Recapitulatif({ content }: { content: RecapContent }) {
  return (
    <aside className={styles.ticket}>
      <div className={styles.kicker}>{content.kicker}</div>
      <h3>
        {content.titre} {content.afficheTapis ? <span className={styles.affiche} data-tapis-affiche /> : null}
      </h3>
      <p className={styles.quand}>{content.quand}</p>
      <dl>
        {content.lignes.map((ligne) => (
          <div key={ligne.label}>
            <dt>{ligne.label}</dt>
            <dd>{ligne.valeur}</dd>
          </div>
        ))}
      </dl>
      <button className={styles.bouton} type="submit">
        {content.action}
        {content.afficheTapis ? <> <span data-tapis-affiche /></> : null}
      </button>
      <small className={styles.note}>{content.note}</small>
    </aside>
  );
}
