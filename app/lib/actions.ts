"use server";

import { redirect } from "next/navigation";
import { classerErreur } from "./auth-erreur";
import { creerClient } from "./supabase";

function suite(email: string) {
  return email === "salle@ligne.club" ? "/bureau" : "/membre";
}

function lireSaisie(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const motDePasse = String(formData.get("motdepasse") || "");
  return { email, motDePasse };
}

export async function entrer(formData: FormData) {
  const { email, motDePasse } = lireSaisie(formData);
  if (!email || !motDePasse) redirect("/connexion");

  const supabase = await creerClient();
  if (!supabase) redirect("/connexion?erreur=pause");

  const { error } = await supabase.auth.signInWithPassword({ email, password: motDePasse });
  if (error) redirect(`/connexion?erreur=${classerErreur(error)}`);
  redirect(suite(email));
}

export async function inscrire(formData: FormData) {
  const { email, motDePasse } = lireSaisie(formData);
  if (!email || !motDePasse) redirect("/connexion");

  const supabase = await creerClient();
  if (!supabase) redirect("/connexion?erreur=pause");

  const { data, error } = await supabase.auth.signUp({ email, password: motDePasse });
  if (error) redirect(`/connexion?erreur=${classerErreur(error)}`);
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    redirect("/connexion?erreur=existant");
  }
  if (!data.session) redirect("/connexion?erreur=confirme");
  redirect(suite(email));
}

export async function essayerDemo() {
  const email = process.env.DEMO_USER_EMAIL || "";
  const motDePasse = process.env.DEMO_USER_PASSWORD || "";
  if (!email || !motDePasse) redirect("/connexion?erreur=pause");

  const supabase = await creerClient();
  if (!supabase) redirect("/connexion?erreur=pause");

  const { error } = await supabase.auth.signInWithPassword({ email, password: motDePasse });
  if (error) {
    const code = classerErreur(error);
    redirect(`/connexion?erreur=${code === "pause" ? "pause" : "motdepasse"}`);
  }
  redirect("/membre");
}

export async function sortir() {
  const supabase = await creerClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}
