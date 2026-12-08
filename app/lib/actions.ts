"use server";

import { redirect } from "next/navigation";
import { classerErreur } from "./auth-erreur";
import { creerClient } from "./supabase";
import { emailSchema, lireSuite, motDePasseConnexionSchema, motDePasseInscriptionSchema } from "./validation";

function destination(suite: string) {
  return suite || "/";
}

function lireSaisie(formData: FormData) {
  const email = emailSchema.safeParse(formData.get("email"));
  const motDePasse = String(formData.get("motdepasse") || "");
  const suite = lireSuite(formData.get("suite"));
  return { email, motDePasse, suite };
}

export async function entrer(formData: FormData) {
  const { email, motDePasse, suite } = lireSaisie(formData);
  const mot = motDePasseConnexionSchema.safeParse(motDePasse);
  if (!email.success) redirect(`/connexion?erreur=adresse${suite ? `&suite=${encodeURIComponent(suite)}` : ""}`);
  if (!mot.success) redirect("/connexion");

  const supabase = await creerClient();
  if (!supabase) redirect("/connexion?erreur=pause");

  const { error } = await supabase.auth.signInWithPassword({ email: email.data, password: mot.data });
  if (error) redirect(`/connexion?erreur=${classerErreur(error)}`);
  redirect(destination(suite));
}

export async function inscrire(formData: FormData) {
  const { email, motDePasse, suite } = lireSaisie(formData);
  if (!email.success) redirect("/connexion?erreur=adresse");
  const mot = motDePasseInscriptionSchema.safeParse(motDePasse);
  if (!mot.success) redirect("/connexion?erreur=court");

  const supabase = await creerClient();
  if (!supabase) redirect("/connexion?erreur=pause");

  const { data, error } = await supabase.auth.signUp({ email: email.data, password: mot.data });
  if (error) redirect(`/connexion?erreur=${classerErreur(error)}`);
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    redirect("/connexion?erreur=existant");
  }
  if (!data.session) redirect("/connexion?erreur=confirme");
  redirect(destination(suite));
}

export async function essayerDemo(formData: FormData) {
  const email = process.env.DEMO_USER_EMAIL || "";
  const motDePasse = process.env.DEMO_USER_PASSWORD || "";
  const suite = lireSuite(formData.get("suite"));
  if (!email || !motDePasse) redirect("/connexion?erreur=pause");

  const supabase = await creerClient();
  if (!supabase) redirect("/connexion?erreur=pause");

  const { error } = await supabase.auth.signInWithPassword({ email, password: motDePasse });
  if (error) {
    const code = classerErreur(error);
    redirect(`/connexion?erreur=${code === "pause" ? "pause" : "motdepasse"}`);
  }
  redirect(destination(suite));
}

export async function sortir() {
  const supabase = await creerClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}
