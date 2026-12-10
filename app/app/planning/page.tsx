import { BandeJours } from "@/blocks/bande-jours/bande-jours";
import { Etat } from "@/blocks/etat/etat";
import { FiltresLiens } from "@/blocks/filtres-liens/filtres-liens";
import { ListeSeances, type GroupeSeances } from "@/blocks/liste-seances/liste-seances";
import { HeroPhoto } from "@/blocks/hero-photo/hero-photo";
import { contenu } from "@/lib/content";
import { ajouterJours, cleJour, heureParis, jourLong, jourMini, numeroJour } from "@/lib/dates";
import { lireAgenda } from "@/lib/agenda";
import { ligneDepuis } from "@/lib/ligne-seance";
import { lireNiveauFiltre, lireTypeFiltre } from "@/lib/validation";
import { ListeStable } from "./liste-stable";
import styles from "./planning.module.css";

function isoMidi(cle: string) {
  return `${cle}T12:00:00.000Z`;
}

function libelle(cle: string, aujourdhui: string, demain: string, aujourdHui: string, demainLibelle: string) {
  if (cle === aujourdhui) return aujourdHui;
  if (cle === demain) return demainLibelle;
  const long = jourLong(isoMidi(cle));
  return long.charAt(0).toUpperCase() + long.slice(1);
}

export default async function Planning({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; niveau?: string }>;
}) {
  const query = await searchParams;
  const type = lireTypeFiltre(query.type);
  const niveau = lireNiveauFiltre(query.niveau);
  const { textes } = contenu();
  const agenda = await lireAgenda();
  const aujourdhui = cleJour(new Date().toISOString());
  const demain = ajouterJours(aujourdhui, 1);
  const fin = ajouterJours(aujourdhui, 6);
  const jours = Array.from({ length: 7 }, (_, index) => {
    const cle = ajouterJours(aujourdhui, index);
    return { id: cle, href: `#j-${cle}`, nom: jourMini(isoMidi(cle)), numero: numeroJour(isoMidi(cle)) };
  });

  const href = (typeLien: string, niveauLien: string) => {
    const params = new URLSearchParams();
    if (typeLien !== "tout") params.set("type", typeLien);
    if (niveauLien !== "tous") params.set("niveau", niveauLien);
    const texte = params.toString();
    return texte ? `/planning?${texte}` : "/planning";
  };

  const seances =
    agenda.etat === "ok"
      ? agenda.seances.filter((seance) => (type === "tout" || seance.type === type) && (niveau === "tous" || String(seance.niveau) === niveau))
      : [];

  const textesLigne = {
    types: textes.types,
    reserver: textes.accueil.reserverCourt,
    bientot: textes.accueil.bientot,
    complet: textes.accueil.complet,
    coach: textes.accueil.coach,
  };

  const prochaine = agenda.etat === "ok" ? agenda.prochaine : null;
  const libres = prochaine ? Math.max(prochaine.capacite - prochaine.prises, 0) : 0;
  const groupes = new Map<string, GroupeSeances>();
  for (const seance of seances) {
    const cle = cleJour(seance.debut);
    const ligne = ligneDepuis(seance, textesLigne);
    const groupe = groupes.get(cle);
    if (groupe) groupe.lignes.push(ligne);
    else {
      groupes.set(cle, {
        id: `j-${cle}`,
        titre: libelle(cle, aujourdhui, demain, textes.accueil.aujourdHui, textes.accueil.demain),
        date: jourLong(seance.debut),
        lignes: [ligne],
      });
    }
  }

  return (
    <main className={styles.page}>
      <HeroPhoto
        content={{
          src: "/photos/hero-planning.jpg",
          alt: textes.planning.photoAlt,
          kicker: textes.planning.plage.replace("{debut}", jourLong(isoMidi(aujourdhui))).replace("{fin}", jourLong(isoMidi(fin))),
          titre: textes.planning.titre,
          sousTitre: textes.planning.intro,
          primaire: null,
          secondaire: null,
          variant: "planning",
          depart: prochaine
            ? {
                href: `/reserver/${prochaine.id}`,
                libelle: textes.accueil.prochain,
                date: jourLong(prochaine.debut),
                heure: heureParis(prochaine.debut),
                dateTime: prochaine.debut,
                seance: prochaine.titre,
                detail: `${textes.accueil.coach} ${prochaine.coach} · ${libres} ${libres === 1 ? textes.planning.tapisLibre : textes.planning.tapisLibres}`,
              }
            : null,
        }}
      />
      <div className={styles.barre}>
        <BandeJours jours={jours} libelle={textes.planning.jours} />
        <FiltresLiens
          groupes={[
            {
              legende: textes.planning.seance,
              liens: (["tout", "course", "hybride", "renfo"] as const).map((valeur) => ({
                href: href(valeur, niveau),
                label: valeur === "tout" ? textes.planning.tout : textes.types[valeur],
                courant: type === valeur,
              })),
            },
            {
              legende: textes.planning.niveau,
              liens: (["tous", "1", "2", "3"] as const).map((valeur) => ({
                href: href(type, valeur),
                label: valeur === "tous" ? textes.planning.tous : valeur,
                courant: niveau === valeur,
              })),
            },
          ]}
        />
      </div>
      <div className={styles.liste}>
        <ListeStable>
          {agenda.etat !== "ok" ? (
            <Etat message={agenda.etat === "pause" ? textes.commun.pause : textes.commun.erreur} />
          ) : groupes.size === 0 ? (
            <Etat message={textes.planning.vide} />
          ) : (
            <ListeSeances groupes={[...groupes.values()]} variant="dense" />
          )}
          <p className={styles.note}>{textes.planning.note}</p>
        </ListeStable>
      </div>
    </main>
  );
}
