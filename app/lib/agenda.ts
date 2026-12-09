import { creerClient } from "./supabase";
import { ajouterJours, cleJour } from "./dates";

export type TypeSeance = "course" | "hybride" | "renfo";

export type SeanceVue = {
  id: string;
  titre: string;
  type: TypeSeance;
  coach: string;
  debut: string;
  dureeMin: number;
  niveau: number;
  capacite: number;
  avecTapis: boolean;
  prises: number;
  tapisPris: number[];
};

export type Agenda =
  | { etat: "ok"; prochaine: SeanceVue | null; seances: SeanceVue[] }
  | { etat: "pause" }
  | { etat: "erreur" };

type Ligne = {
  id: string;
  titre: string;
  type: string;
  debut: string;
  duree_min: number;
  niveau: number;
  capacite: number;
  avec_tapis: boolean;
  coachs: { prenom: string } | { prenom: string }[] | null;
};

type Dispo = { seance_id: string; prises: number; tapis_pris: number[] | null };

function pause(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = (error.message || "").toLowerCase();
  return (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "PGRST204" ||
    message.includes("fetch") ||
    message.includes("relation") ||
    message.includes("schema cache") ||
    message.includes("could not query")
  );
}

function prenom(coachs: Ligne["coachs"]) {
  if (!coachs) return "";
  if (Array.isArray(coachs)) return coachs[0]?.prenom ?? "";
  return coachs.prenom;
}

function vue(ligne: Ligne, dispo: Dispo | undefined): SeanceVue | null {
  if (ligne.type !== "course" && ligne.type !== "hybride" && ligne.type !== "renfo") return null;
  const prises = dispo?.prises ?? 0;
  return {
    id: ligne.id,
    titre: ligne.titre,
    type: ligne.type,
    coach: prenom(ligne.coachs),
    debut: ligne.debut,
    dureeMin: ligne.duree_min,
    niveau: ligne.niveau,
    capacite: ligne.capacite,
    avecTapis: ligne.avec_tapis,
    prises,
    tapisPris: (dispo?.tapis_pris ?? []).filter((n) => typeof n === "number"),
  };
}

export async function lireAgenda(): Promise<Agenda> {
  const supabase = await creerClient();
  if (!supabase) return { etat: "pause" };

  const maintenant = new Date().toISOString();
  const seances = await supabase
    .from("seances")
    .select("id, titre, type, debut, duree_min, niveau, capacite, avec_tapis, coachs(prenom)")
    .gte("debut", maintenant)
    .order("debut", { ascending: true })
    .limit(80);

  if (seances.error) return pause(seances.error) ? { etat: "pause" } : { etat: "erreur" };

  const ids = (seances.data as Ligne[]).map((ligne) => ligne.id);
  const dispos = ids.length
    ? await supabase.from("disponibilites").select("seance_id, prises, tapis_pris").in("seance_id", ids)
    : { data: [], error: null };

  if (dispos.error) return pause(dispos.error) ? { etat: "pause" } : { etat: "erreur" };

  const parId = new Map((dispos.data as Dispo[]).map((ligne) => [ligne.seance_id, ligne]));
  const liste = (seances.data as Ligne[]).map((ligne) => vue(ligne, parId.get(ligne.id))).filter((item): item is SeanceVue => item !== null);
  const prochaine = liste.find((item) => item.avecTapis) ?? null;
  const aujourdhui = cleJour(new Date().toISOString());
  const limite = ajouterJours(aujourdhui, 6);
  const semaine = liste.filter((item) => {
    const cle = cleJour(item.debut);
    return cle >= aujourdhui && cle <= limite;
  });
  return { etat: "ok", prochaine, seances: semaine };
}

export async function lireSeance(id: string): Promise<{ etat: "ok"; seance: SeanceVue | null } | { etat: "pause" } | { etat: "erreur" }> {
  const supabase = await creerClient();
  if (!supabase) return { etat: "pause" };
  const seance = await supabase
    .from("seances")
    .select("id, titre, type, debut, duree_min, niveau, capacite, avec_tapis, coachs(prenom)")
    .eq("id", id)
    .maybeSingle();
  if (seance.error) return pause(seance.error) ? { etat: "pause" } : { etat: "erreur" };
  if (!seance.data) return { etat: "ok", seance: null };
  const dispo = await supabase.from("disponibilites").select("seance_id, prises, tapis_pris").eq("seance_id", id).maybeSingle();
  if (dispo.error) return pause(dispo.error) ? { etat: "pause" } : { etat: "erreur" };
  return { etat: "ok", seance: vue(seance.data as Ligne, (dispo.data as Dispo | null) ?? undefined) };
}

export type ReservationVue = {
  id: string;
  tapis: number | null;
  paireEssai: boolean;
  seance: SeanceVue;
};

export async function lireReservations(): Promise<{ etat: "ok"; lignes: ReservationVue[] } | { etat: "pause" } | { etat: "erreur" }> {
  const supabase = await creerClient();
  if (!supabase) return { etat: "pause" };
  const lignes = await supabase
    .from("reservations")
    .select("id, tapis, paire_essai, statut, seances(id, titre, type, debut, duree_min, niveau, capacite, avec_tapis, coachs(prenom))")
    .eq("statut", "confirmee");
  if (lignes.error) return pause(lignes.error) ? { etat: "pause" } : { etat: "erreur" };
  const maintenant = new Date().toISOString();
  const vues = (lignes.data as {
    id: string;
    tapis: number | null;
    paire_essai: boolean;
    seances: Ligne | Ligne[] | null;
  }[])
    .map((ligne) => {
      const seance = Array.isArray(ligne.seances) ? ligne.seances[0] : ligne.seances;
      if (!seance || seance.debut < maintenant) return null;
      const vueSeance = vue(seance, undefined);
      if (!vueSeance) return null;
      return { id: ligne.id, tapis: ligne.tapis, paireEssai: ligne.paire_essai, seance: vueSeance };
    })
    .filter((item): item is ReservationVue => item !== null)
    .sort((a, b) => a.seance.debut.localeCompare(b.seance.debut));
  return { etat: "ok", lignes: vues };
}

export async function dejaReservee(seanceId: string): Promise<boolean | null> {
  const supabase = await creerClient();
  if (!supabase) return null;
  const { data: claims, error } = await supabase.auth.getClaims();
  if (error || !claims?.claims?.sub) return false;
  const ligne = await supabase
    .from("reservations")
    .select("id")
    .eq("seance_id", seanceId)
    .eq("user_id", claims.claims.sub)
    .eq("statut", "confirmee")
    .maybeSingle();
  if (ligne.error) return null;
  return Boolean(ligne.data);
}
