import Link from "next/link";
import { notFound } from "next/navigation";
import { EnteteCompte } from "@/components/entete";
import { RESERVATIONS, libellePlaces, ouverte, placesRestantes, seanceParId } from "@/lib/club";
import { exiger } from "@/lib/compte";

export const dynamic = "force-dynamic";

export default async function SeanceSalle({ params }: { params: Promise<{ id: string }> }) {
  const compte = await exiger("salle@ligne.club");
  const { id } = await params;
  const seance = seanceParId(id);
  if (!seance || !ouverte(seance)) notFound();
  const nommes = RESERVATIONS.filter((item) => item.seanceId === seance.id);
  return (
    <>
      <EnteteCompte compte={compte} marque="Salle" href="/bureau" />
      <div className="corps">
        <h1>{seance.titre}</h1>
        <p className="lead">
          {seance.jour}, {seance.heure}. {libellePlaces(placesRestantes(seance))}.
        </p>
        <Link href="/bureau" className="quiet" data-testid="retour-bureau">
          Retour
        </Link>
      </div>
      <div>
        {nommes.map((item) => (
          <div className="ligne" key={item.id} data-testid={`inscrit-${item.id}`}>
            <span>
              <strong>{item.nom}</strong>
              <span className="meta">
                {item.email}. {item.paire}
              </span>
            </span>
          </div>
        ))}
        {seance.autres ? (
          <p className="meta" data-testid="autres">
            {seance.autres} autres inscrits
          </p>
        ) : null}
      </div>
    </>
  );
}
