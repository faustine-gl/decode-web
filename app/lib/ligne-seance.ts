import type { LigneSeance } from "@/blocks/liste-seances/liste-seances";
import type { SeanceVue } from "./agenda";
import { heureParis } from "./dates";

export function ligneDepuis(
  seance: SeanceVue,
  textes: {
    types: Record<SeanceVue["type"], string>;
    reserver: string;
    bientot: string;
    complet: string;
    coach: string;
  },
  extra?: { prefixe?: string; places?: string; annulerId?: string | null; annulerLibelle?: string },
): LigneSeance {
  const reste = Math.max(seance.capacite - seance.prises, 0);
  const action = actionLigne(seance, textes);
  return {
    id: extra?.annulerId || seance.id,
    heure: heureParis(seance.debut),
    prefixe: extra?.prefixe,
    titre: seance.titre,
    detail: `${textes.coach} ${seance.coach} · ${seance.dureeMin} min`,
    type: textes.types[seance.type],
    niveau: seance.niveau,
    places: extra?.places ?? (seance.avecTapis ? `${reste} tapis` : `${reste} places`),
    href: extra?.annulerId ? null : action.href,
    bientot: extra?.annulerId ? null : action.bientot,
    annulerId: extra?.annulerId ?? null,
    annulerLibelle: extra?.annulerLibelle,
    complet: extra?.annulerId ? false : reste <= 0,
    reserver: action.reserver,
    completLibelle: textes.complet,
  };
}

export function actionLigne(
  seance: { id: string; avecTapis: boolean },
  textes: { reserver: string; bientot: string },
) {
  if (seance.avecTapis) {
    return { href: `/reserver/${seance.id}`, reserver: textes.reserver, bientot: null as string | null };
  }
  return { href: null as string | null, reserver: textes.reserver, bientot: textes.bientot };
}
