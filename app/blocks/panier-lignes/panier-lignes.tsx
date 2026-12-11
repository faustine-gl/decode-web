import Image from "next/image";
import Link from "next/link";
import styles from "./panier-lignes.module.css";

export type LignePanierVue = {
  id: string;
  nom: string;
  detail: string;
  perso: string | null;
  prix: string;
  quantite: number;
  image: { src: string; alt: string };
  plus: string;
  moins: string;
  quantiteLibelle: string;
  retirer: string;
  maximum: boolean;
};

export function PanierLignes({
  lignes,
  changer,
  retirer,
}: {
  lignes: readonly LignePanierVue[];
  changer: (formData: FormData) => void | Promise<void>;
  retirer: (formData: FormData) => void | Promise<void>;
}) {
  return (
    <ul className={styles.liste}>
      {lignes.map((ligne) => (
        <li key={ligne.id}>
          <div className={styles.photo}>
            <Image src={ligne.image.src} alt={ligne.image.alt} fill sizes="120px" />
          </div>
          <div>
            <b>{ligne.nom}</b>
            <p>{ligne.detail}</p>
            {ligne.perso ? <p>{ligne.perso}</p> : null}
            <p className={styles.prix}>{ligne.prix}</p>
            <form className={styles.qte} action={changer}>
              <input type="hidden" name="id" value={ligne.id} />
              <button type="submit" name="sens" value="moins" disabled={ligne.quantite <= 1} aria-label={ligne.moins}>
                –
              </button>
              <span>
                {ligne.quantiteLibelle} {ligne.quantite}
              </span>
              <button type="submit" name="sens" value="plus" disabled={ligne.maximum} aria-label={ligne.plus}>
                +
              </button>
            </form>
          </div>
          <form action={retirer}>
            <input type="hidden" name="id" value={ligne.id} />
            <button type="submit">{ligne.retirer}</button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export function PanierVide({ titre, texte, href, action }: { titre: string; texte: string; href: string; action: string }) {
  return (
    <div className={styles.vide}>
      <h2>{titre}</h2>
      <p>{texte}</p>
      <Link href={href}>{action}</Link>
    </div>
  );
}
