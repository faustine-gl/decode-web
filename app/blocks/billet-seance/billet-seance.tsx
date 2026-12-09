import styles from "./billet-seance.module.css";

export type BilletContent = {
  kicker: string;
  date: string;
  heure: string;
  dateTime: string;
  titre: string;
  detail: string;
  place: string;
  paire: string;
  annuler: string;
  note: string;
};

export function BilletSeance({
  content,
  reservationId,
  annuler,
}: {
  content: BilletContent;
  reservationId: string;
  annuler: (formData: FormData) => Promise<void>;
}) {
  return (
    <section className={styles.zone}>
      <div className={styles.kicker}>{content.kicker}</div>
      <div className={styles.billet}>
        <time dateTime={content.dateTime}>
          <small>{content.date}</small>
          {content.heure}
        </time>
        <div>
          <h2>{content.titre}</h2>
          <p>{content.detail}</p>
          <strong>{content.place}</strong>
        </div>
      </div>
      <p className={styles.paire}>{content.paire}</p>
      <form action={annuler}>
        <input type="hidden" name="reservation" value={reservationId} />
        <button className={styles.bouton} type="submit">
          {content.annuler}
        </button>
      </form>
      <p className={styles.note}>{content.note}</p>
    </section>
  );
}
