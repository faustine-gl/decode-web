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
        <div className="porte-bas">
          <h1>Club Ligne</h1>
          <p className="porte-lead">Une salle de cours. On entre sans compte.</p>
          <Link href="/offres" className="porte-offres" data-testid="offres">
            Découvrir nos offres
          </Link>
        </div>
      </section>
      <section className="porte-lieu" data-testid="porte-paire">
        <img src="/ligne-paire.jpg" alt="Une paire posée avant le cours." />
        <div>
          <h2>Essayer une paire</h2>
          <p>
            Pendant le cours, essayer une paire est une option. Le cours se fait aussi sans paire. Ça se choisit sur la
            séance, jusqu’au début du cours.
          </p>
          <p>Séance d’essai, carte de séances, abonnement.</p>
        </div>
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
