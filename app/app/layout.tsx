import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import { Cadre } from "@/blocks/cadre/cadre";
import { CoulissesSlot } from "@/blocks/coulisses/coulisses";
import type { SessionAffichee } from "@/blocks/entete/entete";
import { Pied } from "@/blocks/pied/pied";
import { Teintes } from "@/blocks/teintes/teintes";
import { comptePanier, lirePanier } from "@/lib/commerce/panier";
import { contenu } from "@/lib/content";
import { sortir } from "@/lib/actions";
import { lireSession } from "@/lib/session";
import { themePour } from "@/lib/theme";
import "./globals.css";

const texte = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-texte-fichier",
  display: "swap",
  adjustFontFallback: true,
});

const titre = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-titre-fichier",
  display: "swap",
  adjustFontFallback: true,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono-fichier",
  display: "swap",
  adjustFontFallback: true,
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = contenu();
  return {
    title: site.nom,
    icons: {
      icon: [
        { url: "/allure-clair.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
        { url: "/allure-sombre.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
  };
}

function profil(email: string, comptes: Record<string, { prenom: string; initiale: string }>): SessionAffichee {
  const connu = comptes[email];
  if (connu) return { email, ...connu };
  const prenom = email.split("@")[0] || email;
  return { email, prenom, initiale: prenom.slice(0, 1).toUpperCase() };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { site, textes } = contenu();
  const chemin = (await headers()).get("x-chemin") || "/";
  const theme = themePour(chemin, site.themesParRoute, site.themeParDefaut);
  const session = await lireSession();
  const lignes = await lirePanier();
  const compte = comptePanier(lignes);

  return (
    <html lang="fr" data-theme={theme} className={`${texte.variable} ${titre.variable} ${mono.variable}`}>
      <body>
        <Teintes />
        <Cadre
          themes={site.themesParRoute}
          defaut={site.themeParDefaut}
          surPhoto={site.enteteSurPhoto}
          session={session ? profil(session.email, site.comptesDemo) : null}
          deconnexion={sortir}
          panier={compte > 0 ? { href: "/panier", label: `${textes.panier.lien} (${compte})` } : null}
          content={{
            marque: site.marque,
            accueil: "/",
            liens: site.nav,
            reserver: site.reserver,
            connexion: site.connexion,
            mesSeances: site.mesSeances,
            deconnexion: site.deconnexion,
          }}
        >
          {children}
        </Cadre>
        <Pied content={{ marque: site.marque, ligne: site.pied.ligne, signature: site.pied.signature }} />
        <CoulissesSlot actif={process.env.NEXT_PUBLIC_COULISSES === "1"} />
      </body>
    </html>
  );
}
