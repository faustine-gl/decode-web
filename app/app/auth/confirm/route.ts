import { NextResponse, type NextRequest } from "next/server";
import { creerClient } from "@/lib/supabase";
import { lireSuite } from "@/lib/validation";

const TYPES_CONFIRMATION = ["email", "signup"] as const;

type TypeConfirmation = (typeof TYPES_CONFIRMATION)[number];

function estTypeConfirmation(valeur: string | null): valeur is TypeConfirmation {
  return valeur === "email" || valeur === "signup";
}

function versConnexion(request: NextRequest, erreur: "pause" | "lien") {
  return NextResponse.redirect(new URL(`/connexion?erreur=${erreur}`, request.nextUrl.origin));
}

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");
  const suite = lireSuite(request.nextUrl.searchParams.get("next")) || "/mes-seances";

  if (!tokenHash || !estTypeConfirmation(type)) {
    return versConnexion(request, "lien");
  }

  const supabase = await creerClient();
  if (!supabase) return versConnexion(request, "pause");

  const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
  if (error) return versConnexion(request, "lien");

  return NextResponse.redirect(new URL(suite, request.nextUrl.origin));
}
