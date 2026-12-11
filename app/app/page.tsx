import Link from "next/link";
import { CartesCoachs } from "@/blocks/cartes-coachs/cartes-coachs";
import { CartesTypes } from "@/blocks/cartes-types/cartes-types";
import { Etat } from "@/blocks/etat/etat";
import { HeroPhoto } from "@/blocks/hero-photo/hero-photo";
import { PlanSchematique } from "@/blocks/plan-schematique/plan-schematique";
import { RailPaires } from "@/blocks/rail-paires/rail-paires";
import { euros } from "@/lib/commerce/prix";
import { contenu } from "@/lib/content";
import { lireAgenda } from "@/lib/agenda";
import styles from "./accueil.module.css";

export default async function Accueil() {
  const { textes, coachs, catalogue, formules } = contenu();
  const agenda = await lireAgenda();
  const paires = textes.accueil.paires.flatMap((paire) => {
    const modele = catalogue.modeles.find((item) => item.slug === paire.slug);
    const coloris = modele?.coloris.find((item) => item.id === paire.coloris);
    if (!modele || !coloris) return [];
    return [
      {
        id: `${paire.slug}-${paire.coloris}`,
        nom: paire.nom,
        href: `/boutique/${paire.slug}?coloris=${paire.coloris}`,
        src: `/photos/${coloris.fichier}`,
        alt: paire.nom,
      },
    ];
  });

  return (
    <main>
      <HeroPhoto
        content={{
          src: "/photos/hero-accueil.jpg",
          alt: textes.accueil.photoAlt,
          kicker: textes.accueil.kicker,
          titre: textes.accueil.titre,
          sousTitre: textes.accueil.sousTitre,
          primaire: { href: "/planning", label: textes.accueil.reserver },
          secondaire: { href: "#concept", label: textes.accueil.conceptLien },
          faits: {
            valeur: textes.accueil.faitsValeur,
            libelle: textes.accueil.faitsLibelle,
            ligne: textes.accueil.faitsLigne,
          },
          depart: null,
        }}
      />
      <section className={styles.section} id="concept">
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.conceptKicker}</div>
            <h2>{textes.accueil.conceptTitre}</h2>
          </div>
        </div>
        <ol className={styles.temps}>
          {textes.accueil.temps.map((temps) => (
            <li key={temps.numero}>
              <span>{temps.numero}</span>
              <h3>{temps.titre}</h3>
              <p>{temps.texte}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={`${styles.section} ${styles.semaine}`}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.salleKicker}</div>
            <h2>{textes.accueil.salleTitre}</h2>
          </div>
          <p>{textes.accueil.salleTexte}</p>
        </div>
        <PlanSchematique
          content={{
            fenetres: textes.accueil.planFenetres,
            coach: textes.accueil.planCoach,
            entree: textes.accueil.planEntree,
            studio: textes.accueil.planStudio,
            points: textes.accueil.planPoints,
            espaces: textes.accueil.espaces,
          }}
        />
        <Link className={styles.plus} href="/salle">
          {textes.accueil.salleLien}
        </Link>
      </section>
      <section className={styles.section}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.paireKicker}</div>
            <h2>{textes.accueil.paireTitre}</h2>
          </div>
          <p>{textes.accueil.paireTexte}</p>
        </div>
        <RailPaires paires={paires} />
      </section>
      <section className={`${styles.section} ${styles.semaine}`}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.seancesKicker}</div>
            <h2>{textes.accueil.seancesTitre}</h2>
          </div>
          <p>{textes.accueil.seancesTexte}</p>
        </div>
        {agenda.etat === "ok" ? null : (
          <Etat message={agenda.etat === "erreur" ? textes.commun.erreur : textes.commun.pause} />
        )}
        <CartesTypes
          content={{
            photo: { src: "/photos/photo-seance-hybride.jpg", alt: textes.salle.photoPlateauAlt },
            cartes: textes.salle.cours.map((cours) => ({ ...cours, href: "/planning" })),
          }}
        />
        <Link className={styles.plus} href="/planning">
          {textes.accueil.seancesLien}
        </Link>
      </section>
      <section className={styles.section}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.coachsKicker}</div>
            <h2>{textes.accueil.coachsTitre}</h2>
          </div>
        </div>
        <CartesCoachs coachs={coachs} />
      </section>
      <section className={`${styles.section} ${styles.semaine}`}>
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>{textes.accueil.formulesKicker}</div>
            <h2>{textes.accueil.formulesTitre}</h2>
          </div>
        </div>
        <ul className={styles.formules}>
          {formules.map((formule) => (
            <li key={formule.id}>
              <Link href="/formules">
                <span className={styles.kicker}>{formule.kicker}</span>
                <h3>{formule.nom}</h3>
                <p className={styles.prix}>
                  {euros(formule.prix)} <span>{formule.unite}</span>
                </p>
                <p>{formule.texte}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link className={styles.plus} href="/formules">
          {textes.accueil.formulesLien}
        </Link>
      </section>
      <section className={styles.depart}>
        <div>
          <div className={styles.kicker}>{textes.accueil.departKicker}</div>
          <h2>{textes.accueil.departTitre}</h2>
          <p>{textes.accueil.departTexte}</p>
        </div>
        <Link className={styles.bouton} href="/planning">
          {textes.accueil.reserver}
        </Link>
      </section>
    </main>
  );
}
