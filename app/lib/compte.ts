import { redirect } from "next/navigation";
import { lireSession } from "./session";

export async function exiger(email?: string) {
  const session = await lireSession();
  if (!session || (email && session.email !== email)) redirect("/connexion");
  return session;
}
