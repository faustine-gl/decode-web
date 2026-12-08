import styles from "./choix-paire.module.css";

export type ChoixPaireContent = {
  titre: string;
  texte: string;
  sans: string;
  sansDetail: string;
  avec: string;
  avecDetail: string;
};

export function ChoixPaire({ content }: { content: ChoixPaireContent }) {
  return (
    <section className={styles.bloc}>
      <h2>{content.titre}</h2>
      <p>{content.texte}</p>
      <fieldset className={styles.paire}>
        <legend className="sr">{content.titre}</legend>
        <input type="radio" name="paire" id="paire-non" value="non" defaultChecked />
        <label htmlFor="paire-non">
          <b>{content.sans}</b>
          <span>{content.sansDetail}</span>
        </label>
        <input type="radio" name="paire" id="paire-oui" value="oui" />
        <label htmlFor="paire-oui">
          <b>{content.avec}</b>
          <span>{content.avecDetail}</span>
        </label>
      </fieldset>
    </section>
  );
}
