import type { ThemeId } from "@/content/club-ligne/site";

export type { ThemeId };

export function themePour(chemin: string, themes: Record<string, ThemeId>, defaut: ThemeId): ThemeId {
  const normalise = (chemin.split("?")[0] || "/").replace(/\/+$/, "") || "/";
  const cles = Object.keys(themes)
    .filter((cle) => cle !== "/")
    .sort((a, b) => b.length - a.length);
  const trouvee = cles.find((cle) => normalise === cle || normalise.startsWith(`${cle}/`));
  if (trouvee) return themes[trouvee];
  if (normalise === "/" && themes["/"]) return themes["/"];
  return defaut;
}
