/** Clé publique nouvelle, sinon la clé anon le temps que Vercel reçoive la nouvelle. */
export function clePublique() {
  return process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
}
