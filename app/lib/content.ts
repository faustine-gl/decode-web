import { catalogue, coachs, formules, seancesTypes, site, textes } from "@/content/club-ligne";

const marques = {
  "club-ligne": { site, coachs, seancesTypes, catalogue, formules, textes },
} as const;

export type Marque = (typeof marques)["club-ligne"];

export function contenu(): Marque {
  const id = process.env.SITE_ID || "club-ligne";
  const marque = marques[id as keyof typeof marques];
  if (!marque) {
    throw new Error(`SITE_ID inconnu : ${id}`);
  }
  return marque;
}
