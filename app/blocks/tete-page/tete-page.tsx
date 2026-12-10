import Image from "next/image";
import styles from "./tete-page.module.css";

export function TetePage({ kicker, titre, photo }: { kicker: string; titre: string; photo?: { src: string; alt: string } | null }) {
  return (
    <header className={styles.tete}>
      {photo ? (
        <div className={styles.photo}>
          <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 768px) 100vw, 1200px" />
        </div>
      ) : null}
      <div className={styles.kicker}>{kicker}</div>
      <h1>{titre}</h1>
    </header>
  );
}
