export type ThemeId = "labo" | "clair";

export const site = {
  id: "club-ligne",
  nom: "Club Allure",
  marque: "ALLURE",
  themeParDefaut: "labo" as ThemeId,
  enteteSurPhoto: ["/", "/salle", "/planning"] as readonly string[],
  themesParRoute: {
    "/": "labo",
    "/reserver": "labo",
    "/connexion": "labo",
    "/planning": "labo",
    "/salle": "labo",
    "/mes-seances": "labo",
    "/formules": "clair",
    "/boutique": "labo",
    "/panier": "clair",
  } satisfies Record<string, ThemeId>,
  nav: [
    { href: "/planning", label: "Planning" },
    { href: "/formules", label: "Formules" },
    { href: "/boutique", label: "Boutique" },
    { href: "/salle", label: "La salle" },
  ],
  reserver: { href: "/planning", label: "Réserver une séance" },
  connexion: { href: "/connexion", label: "Se connecter" },
  mesSeances: { href: "/mes-seances", label: "Mes séances" },
  deconnexion: "Se déconnecter",
  pied: {
    ligne: "Club de sport en salle · fictif",
    signature: "Démo par Decode",
  },
  comptesDemo: {
    "lea@ligne.club": { prenom: "Léa", initiale: "L" },
  } as Record<string, { prenom: string; initiale: string }>,
};
