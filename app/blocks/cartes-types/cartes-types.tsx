import Image from "next/image";
import Link from "next/link";
import styles from "./cartes-types.module.css";

export type CarteType = { titre: string; meta: string; texte: string; href?: string };

export function CartesTypes({
  content,
}: {
  content: {
    photo: { src: string; alt: string };
    cartes: CarteType[];
  };
}) {
  return (
    <div className={styles.types}>
      <div className={styles.photo}>
        <Image src={content.photo.src} alt={content.photo.alt} fill sizes="(max-width: 768px) 100vw, 55vw" />
      </div>
      <ul>
        {content.cartes.map((carte) => (
          <li key={carte.titre}>
            <h3>
              {carte.href ? (
                <Link href={carte.href}>
                  {carte.titre} <span>{carte.meta}</span>
                </Link>
              ) : (
                <>
                  {carte.titre} <span>{carte.meta}</span>
                </>
              )}
            </h3>
            <p>{carte.texte}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
