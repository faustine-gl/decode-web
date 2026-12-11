"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { Entete, type EnteteContent, type SessionAffichee } from "@/blocks/entete/entete";
import type { ThemeId } from "@/content/club-ligne/site";
import { themePour } from "@/lib/theme";

type Props = {
  themes: Record<string, ThemeId>;
  defaut: ThemeId;
  surPhoto: readonly string[];
  session: SessionAffichee | null;
  deconnexion: () => Promise<void>;
  panier: { href: string; label: string } | null;
  content: EnteteContent;
  children: React.ReactNode;
};

export function Cadre({ themes, defaut, surPhoto, session, deconnexion, panier, content, children }: Props) {
  const chemin = usePathname() || "/";
  const theme = themePour(chemin, themes, defaut);
  const surLaPhoto = surPhoto.includes(chemin);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <Entete
        content={content}
        chemin={chemin}
        session={session}
        deconnexion={deconnexion}
        variant={surLaPhoto ? "sur-photo" : "defaut"}
        panier={panier}
      />
      <div className={surLaPhoto ? undefined : "sous-entete"}>{children}</div>
    </>
  );
}
