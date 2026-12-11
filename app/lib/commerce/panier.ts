import { cookies } from "next/headers";
import { z } from "zod";
import { catalogue } from "@/content/club-ligne/catalogue";
import { montantLigne, type Ligne } from "./prix";

const NOM = "ligne_panier";

const ligneSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  coloris: z.string(),
  pointure: z.number().int(),
  mode: z.enum(["achat", "location"]),
  quantite: z.number().int().min(1).max(catalogue.quantiteMax),
  lacets: z.string().nullable(),
  semelle: z.string().nullable(),
  initiales: z.string().regex(/^[A-Z]{0,3}$/),
});

function options(maxAge: number) {
  return { httpOnly: true, sameSite: "lax" as const, secure: false, path: "/", maxAge };
}

export async function lirePanier(): Promise<Ligne[]> {
  const jar = await cookies();
  const brut = jar.get(NOM)?.value;
  if (!brut) return [];
  try {
    const lu = z.array(ligneSchema).safeParse(JSON.parse(brut));
    if (!lu.success) return [];
    return lu.data.filter((ligne) => montantLigne(ligne) !== null);
  } catch {
    return [];
  }
}

export async function ecrirePanier(lignes: Ligne[]) {
  const jar = await cookies();
  if (lignes.length === 0) {
    jar.set(NOM, "", options(0));
    return;
  }
  jar.set(NOM, JSON.stringify(lignes), options(60 * 60 * 24 * 14));
}

export function comptePanier(lignes: readonly Ligne[]) {
  return lignes.reduce((somme, ligne) => somme + ligne.quantite, 0);
}
