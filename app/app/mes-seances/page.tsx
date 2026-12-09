import Link from "next/link";
import { redirect } from "next/navigation";
import { BilletSeance } from "@/blocks/billet-seance/billet-seance";
import { Etat } from "@/blocks/etat/etat";
import { ListeSeances, type GroupeSeances } from "@/blocks/liste-seances/liste-seances";
import { TetePage } from "@/blocks/tete-page/tete-page";
import { annuler } from "@/lib/actions";
import { lireAgenda, lireReservations } from "@/lib/agenda";
import { contenu } from "@/lib/content";
import { ajouterJours, cleJour, heureParis, jourLong } from "@/lib/dates";
import { ligneDepuis } from "@/lib/ligne-seance";
import { lireSession } from "@/lib/session";
import styles from "./mes-seances.module.css";

function deux(numero: number) {
  return String(numero).padStart(2, "0");
}

export default async function MesSeances({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; erreur?: string }>;
}) {
  const query = await searchParams;
  const session = await lireSession();
  if (!session) redirect("/connexion?suite=/mes-seances");

  const { textes, site } = contenu();
  const connu = site.comptesDemo[session.email];
  const prenom = connu?.prenom || session.email.split("@")[0] || "";
  const reservations = await lireReservations();
  const agenda = await lireAgenda();
  const aujourdhui = cleJour(new Date().toISOString());
  const demain = ajouterJours(aujourdhui, 1);
  const message =
    query.ok === "annulee"
      ? textes.membre.annulee
      : query.erreur === "pause"
        ? textes.commun.pause
        : query.erreur === "echec"
          ? textes.membre.echec
          : "";

  const textesLigne = {
    types: textes.types,
    reserver: textes.accueil.reserverCourt,
    bientot: textes.accueil.bientot,
    complet: textes.accueil.complet,
    coach: textes.accueil.coach,
  };

  const reservees = reservations.etat === "ok" ? new Set(reservations.lignes.map((ligne) => ligne.seance.id)) : new Set<string>();
  const possibles: GroupeSeances[] =
    agenda.etat === "ok"
      ? [
          {
            id: "possibles",
            titre: "",
            date: "",
            lignes: agenda.seances
              .filter((seance) => !reservees.has(seance.id))
              .slice(0, 5)
              .map((seance) => {
                const cle = cleJour(seance.debut);
                const prefixe = cle === aujourdhui ? textes.salle.auj : cle === demain ? textes.salle.dem : cle.slice(5);
                return ligneDepuis(seance, textesLigne, { prefixe });
              }),
          },
        ]
      : [];

  const miennes: GroupeSeances[] =
    reservations.etat === "ok" && reservations.lignes.length
      ? [
          {
            id: "miennes",
            titre: "",
            date: "",
            lignes: reservations.lignes.map((ligne) => {
              const cle = cleJour(ligne.seance.debut);
              const prefixe = cle === aujourdhui ? textes.salle.auj : cle === demain ? textes.salle.dem : cle.slice(5);
              const places = ligne.tapis ? `${textes.membre.tapis} ${deux(ligne.tapis)}` : textes.membre.unePlace;
              return ligneDepuis(ligne.seance, textesLigne, {
                prefixe,
                places,
                annulerId: ligne.id,
                annulerLibelle: textes.membre.annuler,
              });
            }),
          },
        ]
      : [];

  const prochaine = reservations.etat === "ok" ? reservations.lignes[0] : null;
  const pause = reservations.etat !== "ok" || agenda.etat !== "ok";

  return (
    <main>
      <TetePage
        kicker={jourLong(new Date().toISOString())}
        titre={`${textes.membre.bonjour} ${prenom}.`}
        photo={{ src: "/photos/hero-accueil-membre.jpg", alt: textes.membre.photoAlt, etiquette: textes.commun.imageFictive }}
      />
      {message ? <p className={styles.avis} role="status">{message}</p> : null}
      {reservations.etat !== "ok" ? (
        <div className={styles.zone}>
          <Etat message={reservations.etat === "pause" ? textes.commun.pause : textes.commun.erreur} />
        </div>
      ) : prochaine ? (
        <BilletSeance
          annuler={annuler}
          reservationId={prochaine.id}
          content={{
            kicker: `${textes.membre.prochaine} · ${cleJour(prochaine.seance.debut) === aujourdhui ? textes.membre.aujourdHui : jourLong(prochaine.seance.debut)}`,
            date: jourLong(prochaine.seance.debut),
            heure: heureParis(prochaine.seance.debut),
            dateTime: prochaine.seance.debut,
            titre: prochaine.seance.titre,
            detail: `${textes.accueil.coach} ${prochaine.seance.coach} · ${prochaine.seance.dureeMin} min · niveau\u00a0${prochaine.seance.niveau}`,
            place: prochaine.tapis ? `${textes.membre.tapis} ${deux(prochaine.tapis)}` : textes.membre.unePlace,
            paire: prochaine.paireEssai ? textes.membre.paireOui : textes.membre.paireNon,
            annuler: textes.membre.annuler,
            note: textes.membre.gestion,
          }}
        />
      ) : (
        <div className={styles.zone}>
          <Etat message={textes.membre.vide} />
        </div>
      )}
      <section className={styles.zone}>
        <h2>{textes.membre.encore}</h2>
        {agenda.etat !== "ok" ? (
          <Etat message={agenda.etat === "pause" ? textes.commun.pause : textes.commun.erreur} />
        ) : possibles[0]?.lignes.length ? (
          <ListeSeances groupes={possibles} variant="dense" />
        ) : (
          <Etat message={pause ? textes.commun.pause : textes.membre.encoreVide} />
        )}
        <Link className={styles.plus} href="/planning">
          {textes.membre.planning}
        </Link>
      </section>
      <section className={styles.zone} id="mes-seances">
        <h2>{textes.membre.aVenir}</h2>
        {reservations.etat !== "ok" ? null : miennes.length ? (
          <ListeSeances groupes={miennes} variant="dense" annuler={annuler} />
        ) : (
          <Etat message={textes.membre.vide} />
        )}
      </section>
    </main>
  );
}
