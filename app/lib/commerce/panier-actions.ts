"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { catalogue, modeleParSlug, personnaliser, stockDe } from "@/content/club-ligne/catalogue";
import { colorisSchema, initialesSchema, pointureSchema } from "@/lib/validation";
import { ecrirePanier, lirePanier } from "./panier";
import { signatureLigne, type Ligne } from "./prix";

function idLacet(brut: unknown) {
  const lu = z.string().safeParse(brut);
  if (!lu.success) return null;
  return personnaliser.lacets.some((lacet) => lacet.id === lu.data) ? lu.data : null;
}

function idSemelle(brut: unknown) {
  const lu = z.string().safeParse(brut);
  if (!lu.success) return null;
  return personnaliser.semelles.some((semelle) => semelle.id === lu.data) ? lu.data : null;
}

export async function ajouterAuPanier(formData: FormData) {
  const slug = z.string().safeParse(formData.get("slug"));
  const coloris = z.string().safeParse(formData.get("coloris"));
  const pointure = pointureSchema.safeParse(formData.get("pointure"));
  const mode = z.enum(["achat", "location"]).safeParse(formData.get("mode"));
  if (!slug.success || !coloris.success || !mode.success) redirect("/boutique");
  if (!pointure.success) {
    const modeleSansPointure = modeleParSlug(slug.data);
    redirect(modeleSansPointure ? `/boutique/${modeleSansPointure.slug}?erreur=pointure` : "/boutique");
  }

  const modele = modeleParSlug(slug.data);
  const connu = colorisSchema.safeParse(`${slug.data}:${coloris.data}`);
  if (!modele || !connu.success) redirect("/boutique");
  if (stockDe(pointure.data) <= 0) redirect(`/boutique/${modele.slug}?erreur=stock`);

  let lacets: string | null = null;
  let semelle: string | null = null;
  let initiales = "";
  const perso = modele.slug === personnaliser.slug && coloris.data === personnaliser.coloris && mode.data === "achat";
  if (perso) {
    lacets = idLacet(formData.get("lacets"));
    semelle = idSemelle(formData.get("semelle"));
    if (!lacets || !semelle) redirect(`/boutique/${modele.slug}?erreur=saisie`);
    if (formData.get("broderie") === "oui") {
      const lettres = initialesSchema.safeParse(String(formData.get("initiales") ?? "").trim().toUpperCase());
      if (!lettres.success || lettres.data.length === 0) redirect(`/boutique/${modele.slug}?erreur=saisie`);
      initiales = lettres.data;
    }
  }

  const lignes = await lirePanier();
  const brouillon = {
    slug: modele.slug,
    coloris: coloris.data,
    pointure: pointure.data,
    mode: mode.data,
    lacets,
    semelle,
    initiales,
  };
  const deja = lignes.find((ligne) => signatureLigne(ligne) === signatureLigne({ ...brouillon, pointure: brouillon.pointure }));
  if (deja) deja.quantite = Math.min(catalogue.quantiteMax, deja.quantite + 1);
  else {
    const ligne: Ligne = { id: crypto.randomUUID(), quantite: 1, ...brouillon };
    lignes.push(ligne);
  }
  await ecrirePanier(lignes);
  redirect("/panier");
}

export async function changerQuantite(formData: FormData) {
  const id = z.string().uuid().safeParse(formData.get("id"));
  const sens = z.enum(["plus", "moins"]).safeParse(formData.get("sens"));
  if (!id.success || !sens.success) redirect("/panier");
  const lignes = await lirePanier();
  const suivante = lignes.map((ligne) => {
    if (ligne.id !== id.data) return ligne;
    const quantite = ligne.quantite + (sens.data === "plus" ? 1 : -1);
    return { ...ligne, quantite: Math.min(catalogue.quantiteMax, Math.max(1, quantite)) };
  });
  await ecrirePanier(suivante);
  redirect("/panier");
}

export async function retirerLigne(formData: FormData) {
  const id = z.string().uuid().safeParse(formData.get("id"));
  if (!id.success) redirect("/panier");
  const lignes = await lirePanier();
  await ecrirePanier(lignes.filter((ligne) => ligne.id !== id.data));
  redirect("/panier");
}

export async function commander() {
  await ecrirePanier([]);
  redirect("/panier?commande=ok");
}
