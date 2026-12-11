import { Monogramme } from "@/blocks/marque/monogramme";
import styles from "./pied.module.css";

export type PiedContent = {
  marque: string;
  ligne: string;
  signature: string;
};

export function Pied({ content }: { content: PiedContent }) {
  return (
    <footer className={styles.foot} data-theme="labo">
      <div>
        <div className={styles.logo}>
          <Monogramme className={styles.marque} />
          {content.marque}
        </div>
        <span className={styles.meta}>{content.ligne}</span>
      </div>
      <span className={styles.meta}>{content.signature}</span>
    </footer>
  );
}
