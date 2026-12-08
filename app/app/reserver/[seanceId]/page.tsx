import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChoixPaire } from "@/blocks/choix-paire/choix-paire";
import { Etat } from "@/blocks/etat/etat";
import { PlanTapis } from "@/blocks/plan-tapis/plan-tapis";
import { Recapitulatif } from "@/blocks/recapitulatif/recapitulatif";
import { confirmer } from "@/lib/actions";
import { dejaReservee, lireSeance } from "@/lib/agenda";
import { contenu } from "@/lib/content";
import { heureParis, jourLong } from "@/lib/dates";
import { grille } from "@/lib/tapis";
import { seanceIdSchema, tapisSchema } from "@/lib/validation";
import styles from "./reservation.module.css";

const messages: Record<string, "pause" | "erreur" | "deja" | "pris" | "complet" | "enregistree"> = {
  pause: "pause",
  erreur: "erreur",
  deja: "deja",
  pris: "pris",
  complet: "complet",
};

export default async function Reserver({
  params,
  searchParams,
}: {
  params: Promise<{ seanceId: string }>;
  searchParams: Promise<{ tapis?: string; erreur?: string; ok?: string }>;
}) {
  const { seanceId } = await params;
  const query = await searchParams;
  const { textes } = contenu();
  if (!seanceIdSchema.safeParse(seanceId).success) notFound();

  const charge = await lireSeance(seanceId);
  const code = query.ok === "1" ? "enregistree" : messages[query.erreur || ""] || null;
  const message =
    code === "enregistree"
      ? textes.reservation.enregistree
      : code === "pause"
        ? textes.commun.pause
        : code === "deja"
          ? textes.reservation.deja
          : code === "pris"
            ? textes.reservation.pris
            : code === "complet"
              ? textes.reservation.complet
              : code === "erreur"
                ? textes.commun.erreur
                : "";

  if (charge.etat !== "ok") {
    return (
      <main>
        <div className={styles.tete}>
          <Link className={styles.retour} href="/planning">
            {textes.reservation.retour}
          </Link>
          <h1>{textes.reservation.titrePause}</h1>
          <Etat message={charge.etat === "pause" ? textes.commun.pause : textes.commun.erreur} />
        </div>
      </main>
    );
  }

  const seance = charge.seance;
  if (!seance || !seance.avecTapis) notFound();

  const demande = tapisSchema.safeParse(query.tapis);
  const plan = grille(seance, demande.success ? demande.data : null);
  const deja = await dejaReservee(seance.id);

  return (
    <main>
      <div className={styles.tete}>
        <Link className={styles.retour} href="/planning">
          {textes.reservation.retour}
        </Link>
        <div className={styles.kicker}>{`${textes.types.course} · ${jourLong(seance.debut)}`}</div>
        <h1>{textes.reservation.titre}</h1>
      </div>
      <div className={styles.photo}>
        <Image src="/photos/hero-reservation-course.jpg" alt={textes.reservation.photoAlt} fill sizes="100vw" />
        <span className={styles.gen}>{textes.commun.imageFictive}</span>
      </div>
      {message ? <Etat message={message} /> : null}
      <form className={styles.duo} action={confirmer}>
        <input type="hidden" name="seance" value={seance.id} />
        <div className={styles.pile}>
          <section aria-label="Plan de salle">
            <div className={styles.rappel}>
              <div>
                <h2>{seance.titre}</h2>
                <p>{`${jourLong(seance.debut)} · Coach ${seance.coach} · ${seance.dureeMin} min · niveau\u00a0${seance.niveau}`}</p>
              </div>
              <time className={styles.heure} dateTime={seance.debut}>
                {heureParis(seance.debut)}
              </time>
            </div>
            <PlanTapis
              content={{
                fenetres: textes.accueil.fenetres,
                entree: textes.accueil.entree,
                vestiaires: textes.accueil.vestiaires,
                coach: `${textes.accueil.coach} ${seance.coach}`,
                libre: textes.accueil.libre,
                pris: textes.accueil.pris,
                votreChoix: textes.accueil.votreChoix,
                compte: `${plan.libres} libres sur ${seance.capacite}`,
                tapis: plan.tapis,
                choisi: plan.choisi,
              }}
            />
          </section>
          <ChoixPaire
            content={{
              titre: textes.reservation.question,
              texte: textes.reservation.avis,
              sans: textes.reservation.sans,
              sansDetail: textes.reservation.sansDetail,
              avec: textes.reservation.avec,
              avecDetail: textes.reservation.avecDetail,
            }}
          />
        </div>
        <Recapitulatif
          content={{
            kicker: textes.reservation.recap,
            titre: "Tapis",
            quand: `${jourLong(seance.debut)} à ${heureParis(seance.debut)}`,
            lignes: [
              { label: textes.accueil.seance, valeur: seance.titre },
              { label: textes.accueil.coach, valeur: seance.coach },
              { label: textes.accueil.duree, valeur: `${seance.dureeMin} min` },
              { label: textes.accueil.niveauMot, valeur: `${seance.niveau} sur 3` },
              { label: textes.accueil.paire, valeur: deja ? textes.reservation.deja : textes.accueil.paireOption },
            ],
            action: textes.reservation.confirmer,
            note: textes.commun.demoPaiement,
            afficheTapis: true,
          }}
        />
      </form>
    </main>
  );
}
