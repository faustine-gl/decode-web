/** Prix de démo des formules. Un montant = une ligne. */
export const formules = [
  {
    id: "essai",
    kicker: "Pour découvrir",
    nom: "Séance d’essai",
    prix: 12,
    unite: "la séance",
    texte: "Une séance, pour voir la salle et les coachs. Sans engagement.",
    href: "/planning",
    action: "Choisir ma séance",
  },
  {
    id: "carte",
    kicker: "À votre rythme",
    nom: "Carte de séances",
    prix: 100,
    unite: "10 séances",
    texte: "Dix séances à utiliser quand vous voulez. Une annulation vous rend la séance.",
    href: "/planning",
    action: "Voir le planning",
  },
  {
    id: "abonnement",
    kicker: "Chaque semaine",
    nom: "Abonnement",
    prix: 79,
    unite: "par mois",
    texte: "Pour venir chaque semaine sans compter. Annuler ou déplacer en ligne.",
    href: "/planning",
    action: "Voir le planning",
  },
] as const;
