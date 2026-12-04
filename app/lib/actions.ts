"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COMPTES, estCompte } from "./club";

export async function entrer(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!estCompte(email)) redirect("/connexion?erreur=inconnu");
  const jar = await cookies();
  jar.set("compte", email, { httpOnly: true, sameSite: "lax", path: "/" });
  redirect(COMPTES[email]);
}

export async function sortir() {
  const jar = await cookies();
  jar.delete("compte");
  redirect("/");
}
