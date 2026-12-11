import Image from "next/image";
import Link from "next/link";
import { SceneChaussure } from "./scene-chaussure";
import styles from "./fiche-produit.module.css";

type Option = { id: string; nom: string; src: string };

export type FicheContent = {
  slug: string;
  nom: string;
  accroche: string;
  texte: string;
  prixBase: string;
  prixPerso: string;
  location: string;
  retour: { href: string; label: string };
  colorisLegende: string;
  pointureLegende: string;
  coloris: { id: string; nom: string; cle: string; src: string; alt: string; choisi: boolean }[];
  pointures: { valeur: number; stock: string; epuisee: boolean; choisie: boolean }[];
  perso: null | {
    titre: string;
    texte: string;
    lacetsLegende: string;
    semelleLegende: string;
    initiales: string;
    detail: string;
    champ: string;
    plus: string;
    base: string;
    baseAlt: string;
    talonSans: string;
    talonAvec: string;
    lacets: readonly Option[];
    semelles: readonly Option[];
  };
  essayer: string;
  rendre: string;
  garder: string;
  paiement: string;
  louer: string;
  acheter: string;
  erreur: string | null;
};

export function FicheProduit({
  content,
  action,
}: {
  content: FicheContent;
  action: (formData: FormData) => void | Promise<void>;
}) {
  return (
    <form className={styles.fiche} action={action}>
      <input type="hidden" name="slug" value={content.slug} />
      <SceneChaussure
        initial={content.coloris.find((coloris) => coloris.choisi)?.cle ?? content.coloris[0]?.cle ?? ""}
        coloris={content.coloris.map((coloris) => ({
          cle: coloris.cle,
          nom: coloris.nom,
          src: coloris.src,
          alt: coloris.alt,
        }))}
      />
      <div className={styles.info}>
        <Link className={styles.retour} href={content.retour.href}>
          {content.retour.label}
        </Link>
        <div className={styles.kicker}>{content.accroche}</div>
        <h1>{content.nom}</h1>
        <p className={styles.texte}>{content.texte}</p>
        <p className={styles.prix} data-testid="prix-achat">
          <span data-prix="base">{content.prixBase}</span>
          <span data-prix="perso">{content.prixPerso}</span>
        </p>
        <p className={styles.location}>{content.location}</p>
        {content.erreur ? <p className={styles.erreur}>{content.erreur}</p> : null}
        <fieldset className={styles.choix}>
          <legend>{content.colorisLegende}</legend>
          {content.coloris.map((coloris) => (
            <span key={coloris.id}>
              <input id={`coloris-${coloris.cle}`} type="radio" name="coloris" value={coloris.id} defaultChecked={coloris.choisi} />
              <label htmlFor={`coloris-${coloris.cle}`}>
                <i data-pastille={coloris.cle} aria-hidden="true" />
                {coloris.nom}
              </label>
            </span>
          ))}
        </fieldset>
        <fieldset className={styles.pointures}>
          <legend>{content.pointureLegende}</legend>
          {content.pointures.map((pointure) => (
            <span key={pointure.valeur}>
              <input
                id={`pointure-${pointure.valeur}`}
                type="radio"
                name="pointure"
                value={pointure.valeur}
                defaultChecked={pointure.choisie}
                disabled={pointure.epuisee}
              />
              <label htmlFor={`pointure-${pointure.valeur}`}>
                <b>{pointure.valeur}</b>
                <span>{pointure.stock}</span>
              </label>
            </span>
          ))}
        </fieldset>
        {content.perso ? (
          <details className={styles.perso} data-perso="" open>
            <summary>{content.perso.titre}</summary>
            <div className={styles.corps}>
              <p>{content.perso.texte}</p>
              <div className={styles.apercu}>
                <Image src={content.perso.base} alt={content.perso.baseAlt} width={975} height={468} />
                {content.perso.semelles.map((semelle) => (
                  <Image
                    key={semelle.id}
                    src={semelle.src}
                    alt=""
                    width={975}
                    height={468}
                    className={styles.calque}
                    data-calque={`semelle-${semelle.id}`}
                  />
                ))}
                {content.perso.lacets.map((lacet) => (
                  <Image
                    key={lacet.id}
                    src={lacet.src}
                    alt=""
                    width={975}
                    height={468}
                    className={styles.calque}
                    data-calque={`lacets-${lacet.id}`}
                  />
                ))}
              </div>
              <fieldset>
                <legend>{content.perso.lacetsLegende}</legend>
                {content.perso.lacets.map((lacet, index) => (
                  <span key={lacet.id}>
                    <input id={`lacets-${lacet.id}`} type="radio" name="lacets" value={lacet.id} defaultChecked={index === 0} />
                    <label htmlFor={`lacets-${lacet.id}`}>{lacet.nom}</label>
                  </span>
                ))}
              </fieldset>
              <fieldset>
                <legend>{content.perso.semelleLegende}</legend>
                {content.perso.semelles.map((semelle, index) => (
                  <span key={semelle.id}>
                    <input id={`semelle-${semelle.id}`} type="radio" name="semelle" value={semelle.id} defaultChecked={index === 0} />
                    <label htmlFor={`semelle-${semelle.id}`}>{semelle.nom}</label>
                  </span>
                ))}
              </fieldset>
              <div className={styles.talon}>
                <Image src={content.perso.talonSans} alt="" width={160} height={160} data-talon="sans" />
                <Image src={content.perso.talonAvec} alt="" width={160} height={160} data-talon="avec" />
                <label className={styles.broderie}>
                  <input id="initiales" type="checkbox" name="broderie" value="oui" />
                  <span>
                    {content.perso.initiales} <small>{content.perso.plus}</small>
                  </span>
                </label>
              </div>
              <p className={styles.detail}>{content.perso.detail}</p>
              <label className={styles.lettres}>
                {content.perso.champ}
                <input name="initiales" maxLength={3} autoComplete="off" spellCheck={false} />
              </label>
            </div>
          </details>
        ) : null}
        <div className={styles.achat}>
          <section>
            <h2>{content.essayer}</h2>
            <p>{content.rendre}</p>
            <div className={styles.actions}>
              {content.pointures
                .filter((pointure) => !pointure.epuisee)
                .map((pointure) => (
                  <span key={pointure.valeur} data-pointure={pointure.valeur}>
                    <button type="submit" name="mode" value="location">
                      {content.louer} {pointure.valeur}
                    </button>
                  </span>
                ))}
            </div>
          </section>
          <section>
            <h2>{content.garder}</h2>
            <p>{content.paiement}</p>
            <div className={styles.actions}>
              {content.pointures
                .filter((pointure) => !pointure.epuisee)
                .map((pointure) => (
                  <span key={pointure.valeur} data-pointure={pointure.valeur}>
                    <button type="submit" name="mode" value="achat">
                      {content.acheter} {pointure.valeur}
                    </button>
                  </span>
                ))}
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
