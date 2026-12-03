import { Hero } from "@/components/sections/hero";
import { Button } from "@/components/ui/button";
import { Archivo } from "next/font/google";
import Link from "next/link";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "600", "700"] });

export default function EssaiAtelier() {
  const face = archivo.style.fontFamily;
  return (
    <main data-theme="sport" className={archivo.className} style={{ "--font-display": face, "--font-body": face }}>
      <Hero
        variant="media"
        title="Club Ligne"
        media={<img src="/ligne-cours.jpg" alt="La salle Club Ligne, en journée." />}
        action={
          <Button asChild>
            <Link href="/offres" data-testid="offres">
              Découvrir nos offres
            </Link>
          </Button>
        }
      >
        Une salle de cours. On entre sans compte.
      </Hero>
    </main>
  );
}
