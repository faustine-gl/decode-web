import styles from "./cartes-coachs.module.css";

export type CarteCoach = { prenom: string; ligne: string; disciplines: string };

export function CartesCoachs({ coachs }: { coachs: readonly CarteCoach[] }) {
  return (
    <ul className={styles.coachs}>
      {coachs.map((coach) => (
        <li key={coach.prenom}>
          <h3>{coach.prenom}</h3>
          <p>{coach.ligne}</p>
          <span>{coach.disciplines}</span>
        </li>
      ))}
    </ul>
  );
}
