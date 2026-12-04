import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { estCompte, type Compte } from "./club";

export async function lireCompte(): Promise<Compte | ""> {
  const jar = await cookies();
  const email = jar.get("compte")?.value || "";
  return estCompte(email) ? email : "";
}

export async function exiger(email: Compte) {
  const compte = await lireCompte();
  if (compte !== email) redirect("/connexion");
  return compte;
}
