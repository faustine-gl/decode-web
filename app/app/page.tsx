import Image from "next/image";
import Link from "next/link";
import { Etat } from "@/blocks/etat/etat";
import { HeroPhoto } from "@/blocks/hero-photo/hero-photo";
import { NumeroTapis } from "@/blocks/plan-tapis/numero-tapis";
import { PlanTapis, type PlanTapisContent } from "@/blocks/plan-tapis/plan-tapis";
import { contenu } from "@/lib/content";
import { cleJour, heureParis, jourLong } from "@/lib/dates";
import { lireAgenda, type SeanceVue } from "@/lib/agenda";
import { grille } from "@/lib/tapis";
import styles from "./accueil.module.css";

function places(nombre: number, un: string, plusieurs: string) {
  return `${nombre} ${nombre === 1 ? un : plusieurs}`;
}

export default async function Accueil() {
  const { textes } = contenu();
  const agenda = await lireAgenda();
  const seance = agenda.etat === "ok" ? agenda.prochaine : null;
  const plan = seance
    ? grille(seance, null)
    : {
        libres: 12,
        choisi: 7,
        tapis: Array.from({ length: 12 }, (_, index) => ({ numero: index + 1, etat: "libre" as const })),
      };
  const heure = seance ? heureParis(seance.debut) : "";
  const aujourdHui = cleJour(new Date().toISOString());
  const message =
    agenda.etat === "erreur" ? textes.commun.erreur : agenda.etat === "pause" ? textes.commun.pause : textes.commun.vide;

  const planContent: PlanTapisContent = {
    fenetres: textes.accueil.fenetres,
    entree: textes.accueil.entree,
    vestiaires: textes.accueil.vestiaires,
    coach: seance ? `${textes.accueil.coach} ${seance.coach}` : textes.accueil.coach,
    libre: textes.accueil.libre,
    pris: textes.accueil.pris,
    votreChoix: textes.accueil.votreChoix,
    compte: `${places(plan.libres, textes.planning.tapisLibre, textes.planning.tapisLibres)} sur 12`,
    tapis: plan.tapis,
    choisi: plan.choisi,
  };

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
          secondaire: { href: "/salle", label: textes.accueil.salle },
          depart: seance
            ? {
                href: "#plan",
                libelle: textes.accueil.prochain,
                date: jourLong(seance.debut),
                heure,
                dateTime: seance.debut,
                seance: seance.titre,
                detail: `${textes.accueil.coach} ${seance.coach} · ${textes.accueil.niveau} ${seance.niveau} · ${places(plan.libres, textes.planning.tapisLibre, textes.planning.tapisLibres)}`,
              }
            : null,
          annonce: seance ? null : { kicker: textes.accueil.prochain, contenu: <Etat message={message} /> },
        }}
      />
      <section className={styles.section} id="plan" data-testid="plan-salle">
        <div className={styles.tete}>
          <div>
            <div className={styles.kicker}>
              {seance ? `${textes.types.course} · départ de ${heure} · ${seance.titre}` : textes.accueil.planKicker}
            </div>
            <h2>{textes.accueil.planTitre}</h2>
          </div>
          <p>{textes.accueil.planTexte}</p>
        </div>
        {seance ? (
          <form className={styles.resa} action={`/reserver/${seance.id}`} method="get">
            <PlanTapis content={planContent} />
            <Ticket seance={seance} heure={heure} aujourdHui={aujourdHui} choisi={plan.choisi} />
          </form>
        ) : (
          <div className={styles.resa}>
            <PlanTapis content={planContent} />
            <Ticket seance={null} heure="" aujourdHui={aujourdHui} choisi={plan.choisi} />
          </div>
        )}
        <p className={styles.note}>{textes.accueil.noteTapis}</p>
      </section>
      <section className={styles.section}>
        <div className={styles.concept}>
          <div>
            <div className={styles.kicker}>{textes.accueil.conceptKicker}</div>
            <h2>{textes.accueil.conceptTitre}</h2>
            <p>{textes.accueil.conceptTexte}</p>
            <p className={styles.note}>{textes.accueil.conceptPaire}</p>
            <div className={styles.liens}>
              <Link className={styles.plus} href="/planning">
                {textes.accueil.planning}
              </Link>
              <Link className={styles.plus} href="/boutique">
                {textes.accueil.conceptBoutique}
              </Link>
            </div>
          </div>
          <div className={styles.visuel}>
            <Image src="/photos/photo-seance-hybride.jpg" alt={textes.salle.photoPlateauAlt} fill sizes="(max-width: 768px) 100vw, 45vw" />
          </div>
        </div>
      </section>
    </main>
  );
}

function Ticket({
  seance,
  heure,
  aujourdHui,
  choisi,
}: {
  seance: SeanceVue | null;
  heure: string;
  aujourdHui: string;
  choisi: number | null;
}) {
  const { textes } = contenu();
  const quand = seance
    ? `${cleJour(seance.debut) === aujourdHui ? textes.accueil.aujourdHui : jourLong(seance.debut)} à ${heure}`
    : "";
  const action = (
    <>
      {textes.accueil.reserverTapis} <NumeroTapis initial={choisi} />
    </>
  );

  return (
    <aside className={styles.ticket}>
      <div className={styles.kicker}>{textes.accueil.votreDepart}</div>
      <h3>
        Tapis <NumeroTapis initial={choisi} />
      </h3>
      {quand ? <p className={styles.quand}>{quand}</p> : null}
      {seance ? (
        <dl>
          <div>
            <dt>{textes.accueil.seance}</dt>
            <dd>{seance.titre}</dd>
          </div>
          <div>
            <dt>{textes.accueil.coach}</dt>
            <dd>{seance.coach}</dd>
          </div>
          <div>
            <dt>{textes.accueil.duree}</dt>
            <dd>{seance.dureeMin} min</dd>
          </div>
          <div>
            <dt>{textes.accueil.niveauMot}</dt>
            <dd>{seance.niveau} sur 3</dd>
          </div>
          <div>
            <dt>{textes.accueil.paire}</dt>
            <dd>{textes.accueil.paireOption}</dd>
          </div>
        </dl>
      ) : null}
      {seance ? (
        <button className={styles.reserver} type="submit">
          {action}
        </button>
      ) : (
        <Link className={styles.reserver} href="/planning">
          {action}
        </Link>
      )}
      <small className={styles.demo}>{textes.commun.demoPaiement}</small>
    </aside>
  );
}
