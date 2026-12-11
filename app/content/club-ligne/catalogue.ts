export type Usage = "course" | "hybride" | "renfo";

export type Famille = "menthe" | "rose" | "jaune" | "orange" | "violet" | "vert" | "bleu" | "nuit";

export type Coloris = {
  id: string;
  nom: string;
  fichier: string;
  /** Pastille. Le hex reste ici, jamais dans un composant. */
  teinte: string;
  /** Fond du panneau fiche, opposé au coloris, assez sombre pour un texte clair. */
  panneau: string;
  famille: Famille;
};

export type Modele = {
  slug: string;
  nom: string;
  accroche: string;
  texte: string;
  prixAchat: number;
  prixLocation: number;
  /** 0 si le modèle ne se brode pas. */
  prixInitiales: number;
  usages: readonly Usage[];
  coloris: readonly Coloris[];
};

/**
 * Grille de démo, 11 décembre 2026. Un montant = une ligne.
 * Rase 129 €, menthe en tête, cobalt en dernier. Location 8–12 €.
 * Les cinq autres achats tiennent entre 109 € et 159 €.
 */
const rase: readonly Coloris[] = [
  { id: "menthe", nom: "Menthe", fichier: "rase-menthe.webp", teinte: "#7FE3C4", panneau: "#8A2456", famille: "menthe" },
  { id: "braise", nom: "Braise", fichier: "rase-braise.webp", teinte: "#E25A2A", panneau: "#1D5A9E", famille: "orange" },
  { id: "nuit", nom: "Nuit", fichier: "rase-nuit.webp", teinte: "#2A3140", panneau: "#151B86", famille: "nuit" },
  { id: "fluo", nom: "Fluo", fichier: "rase-fluo.webp", teinte: "#D6FF3F", panneau: "#3A0A22", famille: "jaune" },
  { id: "rose", nom: "Rose", fichier: "rase-rose.webp", teinte: "#FF4FA3", panneau: "#0A2246", famille: "rose" },
  { id: "orange", nom: "Orange", fichier: "rase-orange.webp", teinte: "#FF6A10", panneau: "#3A1450", famille: "orange" },
  { id: "violet", nom: "Violet", fichier: "rase-violet.webp", teinte: "#7A2BFF", panneau: "#5A1E08", famille: "violet" },
  { id: "cobalt", nom: "Cobalt", fichier: "rase-cobalt.webp", teinte: "#2F5BFF", panneau: "#B8501E", famille: "bleu" },
];

export const catalogue = {
  pointures: [37, 38, 39, 40, 41, 42, 43, 44] as const,
  pointureDefaut: 40,
  /** Stock de démo, identique pour chaque modèle. 41 est épuisée. */
  stocks: { 37: 2, 38: 4, 39: 1, 40: 3, 41: 0, 42: 5, 43: 2, 44: 1 } as Record<number, number>,
  quantiteMax: 4,
  modeles: [
    {
      slug: "rase",
      nom: "Rase",
      accroche: "Course · légère",
      texte: "Légère, pour les séances rapides sur tapis.",
      prixAchat: 129,
      prixLocation: 12,
      prixInitiales: 15,
      usages: ["course"],
      coloris: rase,
    },
    {
      slug: "cadence",
      nom: "Cadence",
      accroche: "Course · amorti",
      texte: "Amorti maximal, semelle épaisse.",
      prixAchat: 119,
      prixLocation: 9,
      prixInitiales: 0,
      usages: ["course"],
      coloris: [
        { id: "rose-acide", nom: "Rose acide", fichier: "cadence-rose-acide.webp", teinte: "#FF2E95", panneau: "#0A2246", famille: "rose" },
        { id: "vert-cyan", nom: "Vert cyan", fichier: "cadence-vert-cyan.webp", teinte: "#1EE0C0", panneau: "#3A0A22", famille: "vert" },
        { id: "bleu-rose", nom: "Bleu rose", fichier: "cadence-bleu-rose.webp", teinte: "#6B8CFF", panneau: "#5A1E08", famille: "bleu" },
        { id: "violet-orange", nom: "Violet orange", fichier: "cadence-violet-orange.webp", teinte: "#C44BFF", panneau: "#1D5A9E", famille: "violet" },
      ],
    },
    {
      slug: "relance",
      nom: "Relance",
      accroche: "Course · fractionné",
      texte: "Basse et fine, pour le fractionné.",
      prixAchat: 149,
      prixLocation: 11,
      prixInitiales: 0,
      usages: ["course"],
      coloris: [
        { id: "jaune-violet", nom: "Jaune violet", fichier: "relance-jaune-violet.webp", teinte: "#E8FF2A", panneau: "#3A0A22", famille: "jaune" },
        { id: "vert-magenta", nom: "Vert magenta", fichier: "relance-vert-magenta.webp", teinte: "#3DDC97", panneau: "#5A1E08", famille: "vert" },
        { id: "cyan-orange", nom: "Cyan orange", fichier: "relance-cyan-orange.webp", teinte: "#22D3EE", panneau: "#5A1E08", famille: "bleu" },
        { id: "rose-vert", nom: "Rose vert", fichier: "relance-rose-vert.webp", teinte: "#FF4FA3", panneau: "#0A2246", famille: "rose" },
      ],
    },
    {
      slug: "appui",
      nom: "Appui",
      accroche: "Hybride · stable",
      texte: "Stable, avec une sangle, pour l’hybride.",
      prixAchat: 139,
      prixLocation: 10,
      prixInitiales: 0,
      usages: ["hybride"],
      coloris: [
        { id: "orange-bleu", nom: "Orange bleu", fichier: "appui-orange-bleu.webp", teinte: "#FF6A10", panneau: "#0A2246", famille: "orange" },
        { id: "jaune-violet", nom: "Jaune violet", fichier: "appui-jaune-violet.webp", teinte: "#E8FF2A", panneau: "#3A0A22", famille: "jaune" },
        { id: "vert-rose", nom: "Vert rose", fichier: "appui-vert-rose.webp", teinte: "#3DDC97", panneau: "#8A2456", famille: "vert" },
        { id: "rose-vert", nom: "Rose vert", fichier: "appui-rose-vert.webp", teinte: "#FF4FA3", panneau: "#0A2246", famille: "rose" },
      ],
    },
    {
      slug: "virage",
      nom: "Virage",
      accroche: "Hybride · polyvalente",
      texte: "Polyvalente, cage contrastée.",
      prixAchat: 159,
      prixLocation: 10,
      prixInitiales: 0,
      usages: ["hybride"],
      coloris: [
        { id: "vert-rose", nom: "Vert rose", fichier: "virage-vert-rose.webp", teinte: "#3DDC97", panneau: "#8A2456", famille: "vert" },
        { id: "violet-vert", nom: "Violet vert", fichier: "virage-violet-vert.webp", teinte: "#7A2BFF", panneau: "#0A2246", famille: "violet" },
        { id: "rose-bleu", nom: "Rose bleu", fichier: "virage-rose-bleu.webp", teinte: "#FF4FA3", panneau: "#0A2246", famille: "rose" },
        { id: "orange-violet", nom: "Orange violet", fichier: "virage-orange-violet.webp", teinte: "#FF6A10", panneau: "#3A1450", famille: "orange" },
      ],
    },
    {
      slug: "socle",
      nom: "Socle",
      accroche: "Renfo · semelle plate",
      texte: "Semelle plate, pour le renfo.",
      prixAchat: 109,
      prixLocation: 8,
      prixInitiales: 0,
      usages: ["renfo"],
      coloris: [
        { id: "violet-orange", nom: "Violet orange", fichier: "socle-violet-orange.webp", teinte: "#C44BFF", panneau: "#5A1E08", famille: "violet" },
        { id: "magenta-jaune", nom: "Magenta jaune", fichier: "socle-magenta-jaune.webp", teinte: "#FF2E95", panneau: "#3A0A22", famille: "rose" },
        { id: "jaune-turquoise", nom: "Jaune turquoise", fichier: "socle-jaune-turquoise.webp", teinte: "#E8FF2A", panneau: "#0A2246", famille: "jaune" },
        { id: "bleu-rose", nom: "Bleu rose", fichier: "socle-bleu-rose.webp", teinte: "#6B8CFF", panneau: "#8A2456", famille: "bleu" },
      ],
    },
  ] satisfies readonly Modele[],
};

export const personnaliser = {
  slug: "rase",
  coloris: "menthe",
  base: "/photos/perso/rase-base.png",
  talonSans: "/photos/perso/rase-talon-sans-initiales.jpg",
  talonAvec: "/photos/perso/rase-talon-initiales-fg.jpg",
  lacets: [
    { id: "blanc", nom: "Blanc", fichier: "/photos/perso/rase-lacets-blanc.png" },
    { id: "noir", nom: "Noir", fichier: "/photos/perso/rase-lacets-noir.png" },
    { id: "jaune-fluo", nom: "Jaune fluo", fichier: "/photos/perso/rase-lacets-jaune-fluo.png" },
    { id: "rose-neon", nom: "Rose néon", fichier: "/photos/perso/rase-lacets-rose-neon.png" },
  ],
  semelles: [
    { id: "blanche", nom: "Blanche", fichier: "/photos/perso/rase-semelle-blanche.png" },
    { id: "gomme-noire", nom: "Gomme noire", fichier: "/photos/perso/rase-semelle-gomme-noire.png" },
    { id: "orange-vif", nom: "Orange vif", fichier: "/photos/perso/rase-semelle-orange-vif.png" },
    { id: "violet-electrique", nom: "Violet électrique", fichier: "/photos/perso/rase-semelle-violet-electrique.png" },
  ],
} as const;

export function idsColoris(): string[] {
  return catalogue.modeles.flatMap((modele) => modele.coloris.map((coloris) => `${modele.slug}:${coloris.id}`));
}

export function modeleParSlug(slug: string): Modele | undefined {
  return catalogue.modeles.find((modele) => modele.slug === slug);
}

export function stockDe(pointure: number): number {
  return catalogue.stocks[pointure] ?? 0;
}

/** Teintes et états visuels liés au catalogue, pour que les composants n’écrivent aucun hex. */
export function feuilleTeintes(): string {
  const perso = `${personnaliser.slug}-${personnaliser.coloris}`;
  const regles: string[] = [
    "[data-nom]{opacity:0}",
    "[data-vue]{opacity:0}",
    "[data-fond]{opacity:0}",
    '[data-prix="perso"]{display:none}',
    "[data-perso]{display:none}",
    '[data-talon="avec"]{display:none}',
    `body:has(#coloris-${perso}:checked) [data-perso]{display:block}`,
    `body:has(#coloris-${perso}:checked):has(#initiales:checked) [data-prix="base"]{display:none}`,
    `body:has(#coloris-${perso}:checked):has(#initiales:checked) [data-prix="perso"]{display:inline}`,
    `body:has(#initiales:checked) [data-talon="sans"]{display:none}`,
    `body:has(#initiales:checked) [data-talon="avec"]{display:block}`,
  ];
  for (const modele of catalogue.modeles) {
    for (const coloris of modele.coloris) {
      const cle = `${modele.slug}-${coloris.id}`;
      regles.push(`[data-pastille="${cle}"]{--teinte:${coloris.teinte}}`);
      regles.push(`[data-halo="${cle}"]{--halo:${coloris.teinte}}`);
      regles.push(`[data-fond="${cle}"]{--fond:${coloris.panneau}}`);
      regles.push(`body:has(#coloris-${cle}:checked){--panneau:${coloris.panneau}}`);
      regles.push(`body:not([data-scene-js]):has(#coloris-${cle}:checked) [data-nom="${cle}"]{opacity:.28}`);
      regles.push(`body:not([data-scene-js]):has(#coloris-${cle}:checked) [data-vue="${cle}"]{opacity:1}`);
      regles.push(`body:not([data-scene-js]):has(#coloris-${cle}:checked) [data-fond="${cle}"]{opacity:1}`);
    }
  }
  for (const pointure of catalogue.pointures) {
    regles.push(`[data-pointure="${pointure}"]{display:none}`);
    regles.push(`body:has(#pointure-${pointure}:checked) [data-pointure="${pointure}"]{display:inline-flex}`);
  }
  for (const lacet of personnaliser.lacets) {
    regles.push(`[data-calque="lacets-${lacet.id}"]{opacity:0}`);
    regles.push(`body:has(#lacets-${lacet.id}:checked) [data-calque="lacets-${lacet.id}"]{opacity:1}`);
  }
  for (const semelle of personnaliser.semelles) {
    regles.push(`[data-calque="semelle-${semelle.id}"]{opacity:0}`);
    regles.push(`body:has(#semelle-${semelle.id}:checked) [data-calque="semelle-${semelle.id}"]{opacity:1}`);
  }
  return regles.join("");
}
