export type Usage = "course" | "hybride" | "renfo";

export type Coloris = {
  id: string;
  nom: string;
  fichier: string;
  /** Teinte du nuancier. Null tant que la valeur n’est pas relevée sur le fichier. */
  teinte: string | null;
};

export type Modele = {
  slug: string;
  nom: string;
  /** Null : le prix n’est pas décidé. Seule la Rase a un prix validé. */
  prixAchat: number | null;
  prixInitiales: number | null;
  usages: readonly Usage[];
  coloris: readonly Coloris[];
};

const rase: readonly Coloris[] = [
  { id: "menthe", nom: "Menthe", fichier: "rase-menthe.webp", teinte: null },
  { id: "braise", nom: "Braise", fichier: "rase-braise.webp", teinte: null },
  { id: "nuit", nom: "Nuit", fichier: "rase-nuit.webp", teinte: null },
  { id: "fluo", nom: "Fluo", fichier: "rase-fluo.webp", teinte: null },
  { id: "rose", nom: "Rose", fichier: "rase-rose.webp", teinte: null },
  { id: "orange", nom: "Orange", fichier: "rase-orange.webp", teinte: null },
  { id: "violet", nom: "Violet", fichier: "rase-violet.webp", teinte: null },
  { id: "cobalt", nom: "Cobalt", fichier: "rase-cobalt.webp", teinte: null },
];

export const catalogue = {
  pointures: [37, 38, 39, 40, 41, 42, 43, 44] as const,
  modeles: [
    {
      slug: "rase",
      nom: "Rase",
      prixAchat: 129,
      prixInitiales: 15,
      usages: ["course"],
      coloris: rase,
    },
    {
      slug: "cadence",
      nom: "Cadence",
      prixAchat: null,
      prixInitiales: null,
      usages: ["course"],
      coloris: [
        { id: "rose-acide", nom: "Rose acide", fichier: "cadence-rose-acide.webp", teinte: null },
        { id: "vert-cyan", nom: "Vert cyan", fichier: "cadence-vert-cyan.webp", teinte: null },
        { id: "bleu-rose", nom: "Bleu rose", fichier: "cadence-bleu-rose.webp", teinte: null },
        { id: "violet-orange", nom: "Violet orange", fichier: "cadence-violet-orange.webp", teinte: null },
      ],
    },
    {
      slug: "relance",
      nom: "Relance",
      prixAchat: null,
      prixInitiales: null,
      usages: ["course"],
      coloris: [
        { id: "jaune-violet", nom: "Jaune violet", fichier: "relance-jaune-violet.webp", teinte: null },
        { id: "vert-magenta", nom: "Vert magenta", fichier: "relance-vert-magenta.webp", teinte: null },
        { id: "cyan-orange", nom: "Cyan orange", fichier: "relance-cyan-orange.webp", teinte: null },
        { id: "rose-vert", nom: "Rose vert", fichier: "relance-rose-vert.webp", teinte: null },
      ],
    },
    {
      slug: "appui",
      nom: "Appui",
      prixAchat: null,
      prixInitiales: null,
      usages: ["hybride"],
      coloris: [
        { id: "orange-bleu", nom: "Orange bleu", fichier: "appui-orange-bleu.webp", teinte: null },
        { id: "jaune-violet", nom: "Jaune violet", fichier: "appui-jaune-violet.webp", teinte: null },
        { id: "vert-rose", nom: "Vert rose", fichier: "appui-vert-rose.webp", teinte: null },
        { id: "rose-vert", nom: "Rose vert", fichier: "appui-rose-vert.webp", teinte: null },
      ],
    },
    {
      slug: "virage",
      nom: "Virage",
      prixAchat: null,
      prixInitiales: null,
      usages: ["hybride"],
      coloris: [
        { id: "vert-rose", nom: "Vert rose", fichier: "virage-vert-rose.webp", teinte: null },
        { id: "violet-vert", nom: "Violet vert", fichier: "virage-violet-vert.webp", teinte: null },
        { id: "rose-bleu", nom: "Rose bleu", fichier: "virage-rose-bleu.webp", teinte: null },
        { id: "orange-violet", nom: "Orange violet", fichier: "virage-orange-violet.webp", teinte: null },
      ],
    },
    {
      slug: "socle",
      nom: "Socle",
      prixAchat: null,
      prixInitiales: null,
      usages: ["renfo"],
      coloris: [
        { id: "violet-orange", nom: "Violet orange", fichier: "socle-violet-orange.webp", teinte: null },
        { id: "magenta-jaune", nom: "Magenta jaune", fichier: "socle-magenta-jaune.webp", teinte: null },
        { id: "jaune-turquoise", nom: "Jaune turquoise", fichier: "socle-jaune-turquoise.webp", teinte: null },
        { id: "bleu-rose", nom: "Bleu rose", fichier: "socle-bleu-rose.webp", teinte: null },
      ],
    },
  ] satisfies readonly Modele[],
};

export function idsColoris(): string[] {
  return catalogue.modeles.flatMap((modele) => modele.coloris.map((coloris) => `${modele.slug}:${coloris.id}`));
}
