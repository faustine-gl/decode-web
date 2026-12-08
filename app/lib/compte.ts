import { redirect } from "next/navigation";
import { creerClient } from "./supabase";

export async function lireCompte(): Promise<string> {
  const supabase = await creerClient();
  if (!supabase) return "";
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user?.email) return "";
  return data.user.email;
}

export async function exiger(email?: string) {
  const compte = await lireCompte();
  if (!compte || (email && compte !== email)) redirect("/connexion");
  return compte;
}
