import { modeleParSlug, personnaliser } from "@/content/club-ligne/catalogue";

export type ModeLigne = "achat" | "location";

export type Ligne = {
  id: string;
  slug: string;
  coloris: string;
  pointure: number;
  mode: ModeLigne;
  quantite: number;
  lacets: string | null;
  semelle: string | null;
  initiales: string;
};

export function euros(montant: number) {
  return `${montant}\u00a0€`;
}

export function montantLigne(ligne: Pick<Ligne, "slug" | "mode" | "quantite" | "initiales" | "coloris">): number | null {
  const modele = modeleParSlug(ligne.slug);
  if (!modele) return null;
  const base = ligne.mode === "achat" ? modele.prixAchat : modele.prixLocation;
  const brode =
    ligne.mode === "achat" &&
    ligne.slug === personnaliser.slug &&
    ligne.coloris === personnaliser.coloris &&
    ligne.initiales.length > 0
      ? modele.prixInitiales
      : 0;
  return (base + brode) * ligne.quantite;
}

export function totalPanier(lignes: readonly Ligne[]): number {
  return lignes.reduce((somme, ligne) => somme + (montantLigne(ligne) ?? 0), 0);
}

export function signatureLigne(ligne: Pick<Ligne, "slug" | "coloris" | "pointure" | "mode" | "lacets" | "semelle" | "initiales">) {
  return [ligne.slug, ligne.coloris, String(ligne.pointure), ligne.mode, ligne.lacets ?? "", ligne.semelle ?? "", ligne.initiales].join("|");
}
