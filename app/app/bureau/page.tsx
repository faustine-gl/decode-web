import Link from "next/link";
import { EnteteCompte } from "@/components/entete";
import { SEANCES, inscrits, libellePlaces, ouverte, placesRestantes } from "@/lib/club";
import { exiger } from "@/lib/compte";

export const dynamic = "force-dynamic";

export default async function Bureau() {
  const compte = await exiger("salle@ligne.club");
  const seances = SEANCES.filter(ouverte);
  return (
    <>
      <EnteteCompte compte={compte} marque="Salle" href="/bureau" />
      <div className="corps">
        <h1>Séances</h1>
        <p className="lead">Les séances à venir. Ouvrir une séance pour voir les inscrits.</p>
      </div>
      <div>
        {seances.map((item) => {
          const meta = `${item.jour}, ${item.heure}. ${inscrits(item)} inscrits. ${libellePlaces(placesRestantes(item))}`;
          return (
            <Link className="slot" key={item.id} href={`/bureau/${item.id}`} data-testid={`bureau-${item.id}`}>
              <span className="when">{item.heure}</span>
              <span>
                <strong>{item.titre}</strong>
                <span className="meta">{meta}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
