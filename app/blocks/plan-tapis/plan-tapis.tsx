import styles from "./plan-tapis.module.css";

export type TapisEtat = "libre" | "pris";

export type PlanTapisContent = {
  fenetres: string;
  entree: string;
  vestiaires: string;
  coach: string;
  libre: string;
  pris: string;
  votreChoix: string;
  compte: string;
  tapis: { numero: number; etat: TapisEtat }[];
  choisi: number | null;
};

function deux(numero: number) {
  return String(numero).padStart(2, "0");
}

export function PlanTapis({ content }: { content: PlanTapisContent }) {
  return (
    <div className={styles.plan}>
      <div className={styles.room}>
        <span className={styles.windows} />
        <span className={styles.tag}>{content.fenetres}</span>
        <div className={styles.tapis}>
          {content.tapis.map((item) => {
            const id = `tapis-${item.numero}`;
            const pris = item.etat === "pris";
            return (
              <div key={item.numero}>
                <input
                  type="radio"
                  name="tapis"
                  id={id}
                  value={item.numero}
                  disabled={pris}
                  defaultChecked={!pris && item.numero === content.choisi}
                  aria-label={`Tapis ${deux(item.numero)}, ${pris ? content.pris : content.libre}`}
                />
                <label className={styles.tm} htmlFor={id}>
                  <i className={styles.corps} />
                  <b className={styles.num}>{deux(item.numero)}</b>
                </label>
              </div>
            );
          })}
        </div>
        <div className={styles.foot}>
          <span className={styles.tag}>{content.entree}</span>
          <span className={styles.coach}>{content.coach}</span>
          <span className={styles.tag}>{content.vestiaires}</span>
        </div>
      </div>
      <div className={styles.legend}>
        <span>
          <i />
          {content.libre}
        </span>
        <span>
          <i className={styles.pris} />
          {content.pris}
        </span>
        <span>
          <i className={styles.choix} />
          {content.votreChoix}
        </span>
        <em className={styles.compte}>{content.compte}</em>
      </div>
    </div>
  );
}
