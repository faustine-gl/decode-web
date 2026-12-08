import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function creerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !cle) return null;

  const jar = await cookies();
  return createServerClient(url, cle, {
    cookies: {
      getAll() {
        return jar.getAll();
      },
      setAll(liste) {
        try {
          liste.forEach(({ name, value, options }) => jar.set(name, value, options));
        } catch {
          // Un Server Component peut lire la session sans réécrire le cookie.
        }
      },
    },
  });
}
