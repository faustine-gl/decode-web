import type { SeanceVue } from "./agenda";

export function grille(seance: SeanceVue, demande: number | null) {
  const pris = new Set(seance.tapisPris);
  const libres = Array.from({ length: 12 }, (_, index) => index + 1).filter((numero) => !pris.has(numero));
  const choisi = demande && libres.includes(demande) ? demande : (libres[0] ?? null);
  return {
    libres: libres.length,
    choisi,
    tapis: Array.from({ length: 12 }, (_, index) => {
      const numero = index + 1;
      return { numero, etat: pris.has(numero) ? ("pris" as const) : ("libre" as const) };
    }),
  };
}
