export const seancesTypes = [
  {
    id: "tempo-45",
    titre: "Tempo 45",
    type: "course",
    dureeMin: 45,
    niveau: 2,
    avecTapis: true,
  },
  {
    id: "fractionne-court",
    titre: "Fractionné court",
    type: "course",
    dureeMin: 40,
    niveau: 3,
    avecTapis: true,
  },
  {
    id: "footing",
    titre: "Footing en salle",
    type: "course",
    dureeMin: 30,
    niveau: 1,
    avecTapis: true,
  },
  {
    id: "cotes",
    titre: "Côtes",
    type: "course",
    dureeMin: 40,
    niveau: 3,
    avecTapis: true,
  },
  {
    id: "hybride-40",
    titre: "Hybride 40",
    type: "hybride",
    dureeMin: 40,
    niveau: 2,
    avecTapis: false,
  },
  {
    id: "renfo",
    titre: "Renfo bas du corps",
    type: "renfo",
    dureeMin: 45,
    niveau: 1,
    avecTapis: false,
  },
] as const;

export type TypeSeance = (typeof seancesTypes)[number]["type"];
