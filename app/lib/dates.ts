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

export function instantParis(iso: string) {
  const jour = cleJour(iso);
  const [annee, mois, jourMois] = jour.split("-").map(Number);
  return Date.UTC(annee, mois - 1, jourMois);
}
