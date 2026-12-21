import { z } from "zod";
import { idsColoris } from "@/content/club-ligne/catalogue";

export const emailSchema = z.string().trim().toLowerCase().email().max(200);

export const motDePasseConnexionSchema = z.string().min(1).max(200);

export const motDePasseInscriptionSchema = z.string().min(8).max(200);

export const tapisSchema = z.coerce.number().int().min(1).max(12);

export const seanceIdSchema = z.string().uuid();

export const typeFiltreSchema = z.enum(["tout", "course", "hybride", "renfo"]);

export const niveauFiltreSchema = z.enum(["tous", "1", "2", "3"]);

export function lireTypeFiltre(brut: unknown) {
  const lu = typeFiltreSchema.safeParse(brut);
  return lu.success ? lu.data : "tout";
}

export function lireNiveauFiltre(brut: unknown) {
  const lu = niveauFiltreSchema.safeParse(brut);
  return lu.success ? lu.data : "tous";
}

export const paireSchema = z.enum(["oui", "non"]);

export const pointureSchema = z.coerce.number().int().min(37).max(44);

export const initialesSchema = z.string().regex(/^[A-Z]{0,3}$/);

const cheminInterne = /^\/(?:[A-Za-z0-9._~-]+\/?)*(?:\?[A-Za-z0-9._~%=&+-]*)?$/;

export const suiteSchema = z
  .string()
  .max(300)
  .refine(
    (valeur) => cheminInterne.test(valeur) && !valeur.includes("//") && !valeur.includes("\\") && !valeur.split("/").includes(".."),
    "chemin interne",
  );

export const colorisSchema = z.string().refine((id) => idsColoris().includes(id), "coloris inconnu");

export function lireSuite(brut: unknown): string {
  const lu = suiteSchema.safeParse(typeof brut === "string" ? brut : "");
  return lu.success ? lu.data : "";
}

export function urlConfirmation(site: string, suite: string): string | undefined {
  if (!site) return undefined;
  const chemin = lireSuite(suite) || "/mes-seances";
  return `${site}/auth/confirm?next=${encodeURIComponent(chemin)}`;
}
