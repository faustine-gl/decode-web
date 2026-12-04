export type Seance = {
  id: string;
  titre: string;
  jour: string;
  heure: string;
  debut: string;
  capacite: number;
  autres: number;
};

const MAINTENANT = Date.parse("2026-12-01T15:00:00+01:00");

export const SEANCES: Seance[] = [
  { id: "footing", titre: "Footing", jour: "Mardi 1 décembre", heure: "6 h 30", debut: "2026-12-01T06:30:00+01:00", capacite: 20, autres: 4 },
  { id: "force", titre: "Force", jour: "Mardi 1 décembre", heure: "18 h 30", debut: "2026-12-01T18:30:00+01:00", capacite: 12, autres: 12 },
  { id: "sortie", titre: "Sortie longue", jour: "Mercredi 2 décembre", heure: "7 h", debut: "2026-12-02T07:00:00+01:00", capacite: 8, autres: 6 },
  { id: "renfo", titre: "Renfo", jour: "Jeudi 3 décembre", heure: "12 h 15", debut: "2026-12-03T12:15:00+01:00", capacite: 10, autres: 2 },
  { id: "simulation", titre: "Simulation", jour: "Dimanche 6 décembre", heure: "10 h", debut: "2026-12-06T10:00:00+01:00", capacite: 10, autres: 3 },
];

export const RESERVATIONS = [
  { id: "r-renfo", seanceId: "renfo", nom: "Léa", email: "lea@ligne.club", paire: "Sans paire" },
];

export const COMPTES = {
  "lea@ligne.club": "/membre",
  "salle@ligne.club": "/bureau",
} as const;

export type Compte = keyof typeof COMPTES;

export function estCompte(email: string): email is Compte {
  return email in COMPTES;
}

export function seanceParId(id: string) {
  return SEANCES.find((item) => item.id === id);
}

export function ouverte(seance: Seance) {
  return Date.parse(seance.debut) > MAINTENANT;
}

export function placesRestantes(seance: Seance) {
  const prises = RESERVATIONS.filter((item) => item.seanceId === seance.id).length;
  return seance.capacite - seance.autres - prises;
}

export function libellePlaces(n: number) {
  if (n <= 0) return "Complet";
  return n === 1 ? "1 place" : `${n} places`;
}

export function inscrits(seance: Seance) {
  return seance.autres + RESERVATIONS.filter((item) => item.seanceId === seance.id).length;
}
