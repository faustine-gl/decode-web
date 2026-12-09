import Image from "next/image";
import styles from "./cartes-types.module.css";

export type CarteType = { titre: string; meta: string; texte: string };

export function CartesTypes({
  content,
}: {
  content: {
    photo: { src: string; alt: string; etiquette: string };
    cartes: CarteType[];
  };
}) {
  return (
    <div className={styles.types}>
      <div className={styles.photo}>
        <Image src={content.photo.src} alt={content.photo.alt} fill sizes="(max-width: 768px) 100vw, 55vw" />
        <span>{content.photo.etiquette}</span>
      </div>
      <ul>
        {content.cartes.map((carte) => (
          <li key={carte.titre}>
            <h3>
              {carte.titre} <span>{carte.meta}</span>
            </h3>
            <p>{carte.texte}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
