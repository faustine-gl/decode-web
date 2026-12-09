const fuseau = "Europe/Paris";

export function cleJour(iso: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: fuseau,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(iso));
}

export function heureParis(iso: string) {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZone: fuseau,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const heure = parts.find((part) => part.type === "hour")?.value ?? "";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "";
  return `${heure}:${minute}`;
}

export function jourLong(iso: string) {
  const texte = new Intl.DateTimeFormat("fr-FR", {
    timeZone: fuseau,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(iso));
  return texte.replace(",", "");
}

export function ajouterJours(cle: string, nombre: number) {
  const [annee, mois, jour] = cle.split("-").map(Number);
  const date = new Date(Date.UTC(annee, mois - 1, jour + nombre));
  const moisTexte = String(date.getUTCMonth() + 1).padStart(2, "0");
  const jourTexte = String(date.getUTCDate()).padStart(2, "0");
  return `${date.getUTCFullYear()}-${moisTexte}-${jourTexte}`;
}

export function jourMini(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: fuseau, weekday: "short" })
    .format(new Date(iso))
    .replace(".", "");
}

export function numeroJour(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: fuseau, day: "numeric" }).format(new Date(iso));
}

export function instantParis(iso: string) {
  const jour = cleJour(iso);
  const [annee, mois, jourMois] = jour.split("-").map(Number);
  return Date.UTC(annee, mois - 1, jourMois);
}
