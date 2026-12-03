import { EnteteSalle } from "@/components/entete";
import { SEANCES, libellePlaces, ouverte, placesRestantes } from "@/lib/club";
import { Host_Grotesk } from "next/font/google";
import Link from "next/link";

const host = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500"] });

export default function Porte() {
  const seances = SEANCES.filter(ouverte);
  return (
    <main className={`${host.className} porte`}>
      <section className="porte-hero">
        <img src="/ligne-cours.jpg" alt="La salle Club Ligne, en journée." />
        <EnteteSalle />
        <h1>Club Ligne</h1>
        <Link href="/offres" className="porte-offres" data-testid="offres">
          Découvrir nos offres
        </Link>
      </section>
      <section className="porte-seances" aria-labelledby="seances-titre">
        <h2 id="seances-titre">Séances</h2>
        {seances.length === 0 ? <p className="meta">Aucune séance ouverte.</p> : null}
        {seances.map((item) => {
          const reste = placesRestantes(item);
          const meta = `${item.jour}. ${libellePlaces(reste)}`;
          return (
            <div className={reste <= 0 ? "slot is-full" : "slot"} key={item.id} data-testid={`seance-publique-${item.id}`}>
              <span className="when">{item.heure}</span>
              <span>
                <strong>{item.titre}</strong>
                <span className="meta">{meta}</span>
              </span>
            </div>
          );
        })}
      </section>
    </main>
  );
}
