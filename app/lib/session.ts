import { creerClient } from "./supabase";

export type SessionLue = { id: string; email: string };

/**
 * Vérifie le jeton. `getClaims` contrôle la signature en local si les clés
 * sont asymétriques, et interroge Auth sinon. On ne lit pas `getSession`.
 */
export async function lireSession(): Promise<SessionLue | null> {
  const supabase = await creerClient();
  if (!supabase) return null;
  try {
    const { data, error } = await supabase.auth.getClaims();
    if (error || !data?.claims?.sub) return null;
    const email = typeof data.claims.email === "string" ? data.claims.email : "";
    if (!email) return null;
    return { id: data.claims.sub, email };
  } catch {
    return null;
  }
}
