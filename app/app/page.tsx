import { EnteteSalle } from "@/components/entete";
import { SEANCES, libellePlaces, ouverte, placesRestantes } from "@/lib/club";
import Link from "next/link";

export default function Porte() {
  const seances = SEANCES.filter(ouverte);
  return (
    <>
      <EnteteSalle />
      <section className="hero">
        <div>
          <div className="corps">
            <h1>Club Ligne</h1>
            <Link href="/offres" className="primary" data-testid="offres">
              Découvrir nos offres
            </Link>
          </div>
          <div>
            {seances.map((item) => {
              const reste = placesRestantes(item);
              const meta = `${item.jour}, ${item.heure}. ${libellePlaces(reste)}`;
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
          </div>
        </div>
        <img src="/ligne-cours.jpg" alt="La salle Club Ligne, en journée." />
      </section>
    </>
  );
}
