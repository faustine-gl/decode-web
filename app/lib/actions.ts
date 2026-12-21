"use server";

import { redirect } from "next/navigation";
import { classerErreur } from "./auth-erreur";
import { creerClient } from "./supabase";
import { lireSeance } from "./agenda";
import { lireSession } from "./session";
import { emailSchema, lireSuite, motDePasseConnexionSchema, motDePasseInscriptionSchema, paireSchema, seanceIdSchema, tapisSchema, urlConfirmation } from "./validation";

function destination(suite: string) {
  return suite || "/";
}

function adresseSite() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "";
  if (site) return site;
  const vercel = process.env.VERCEL_URL || "";
  return vercel ? `https://${vercel}` : "";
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

  const emailRedirectTo = urlConfirmation(adresseSite(), suite);
  const { data, error } = await supabase.auth.signUp({
    email: email.data,
    password: mot.data,
    ...(emailRedirectTo ? { options: { emailRedirectTo } } : {}),
  });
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

export async function confirmer(formData: FormData) {
  const id = seanceIdSchema.safeParse(formData.get("seance"));
  if (!id.success) redirect("/");
  const retour = `/reserver/${id.data}`;
  const supabase = await creerClient();
  if (!supabase) redirect(`${retour}?erreur=pause`);

  const session = await lireSession();
  const tapis = tapisSchema.safeParse(formData.get("tapis"));
  const paire = paireSchema.safeParse(formData.get("paire"));
  const suite = `${retour}${tapis.success ? `?tapis=${String(tapis.data).padStart(2, "0")}` : ""}`;
  if (!session) redirect(`/connexion?suite=${encodeURIComponent(suite)}`);

  const seance = await lireSeance(id.data);
  if (seance.etat === "pause") redirect(`${retour}?erreur=pause`);
  if (seance.etat === "erreur" || !seance.seance) redirect(`${retour}?erreur=erreur`);
  if (!seance.seance.avecTapis || !tapis.success) redirect(`${retour}?erreur=erreur`);

  const { error } = await supabase.from("reservations").insert({
    user_id: session.id,
    seance_id: id.data,
    tapis: tapis.data,
    paire_essai: paire.success && paire.data === "oui",
    statut: "confirmee",
  });
  if (error) {
    const message = (error.message || "").toLowerCase();
    if (error.code === "23505" && message.includes("tapis")) redirect(`${retour}?erreur=pris&tapis=${tapis.data}`);
    if (error.code === "23505") redirect(`${retour}?erreur=deja&tapis=${tapis.data}`);
    if (message.includes("complete") || message.includes("complète")) redirect(`${retour}?erreur=complet`);
    if (message.includes("relation") || message.includes("schema cache")) redirect(`${retour}?erreur=pause`);
    redirect(`${retour}?erreur=erreur`);
  }
  redirect(`${retour}?ok=1`);
}

export async function annuler(formData: FormData) {
  const id = seanceIdSchema.safeParse(formData.get("reservation"));
  if (!id.success) redirect("/mes-seances?erreur=echec");
  const session = await lireSession();
  if (!session) redirect("/connexion?suite=/mes-seances");
  const supabase = await creerClient();
  if (!supabase) redirect("/mes-seances?erreur=pause");
  const { data, error } = await supabase
    .from("reservations")
    .update({ statut: "annulee" })
    .eq("id", id.data)
    .eq("user_id", session.id)
    .eq("statut", "confirmee")
    .select("id");
  if (error) {
    const message = (error.message || "").toLowerCase();
    if (message.includes("relation") || message.includes("schema cache")) redirect("/mes-seances?erreur=pause");
    redirect("/mes-seances?erreur=echec");
  }
  if (!data?.length) redirect("/mes-seances?erreur=echec");
  redirect("/mes-seances?ok=annulee");
}

export async function sortir() {
  const supabase = await creerClient();
  if (supabase) await supabase.auth.signOut({ scope: "local" });
  redirect("/");
}
