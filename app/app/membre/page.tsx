import { EnteteCompte } from "@/components/entete";
import { RESERVATIONS, SEANCES, libellePlaces, ouverte, placesRestantes, seanceParId } from "@/lib/club";
import { exiger } from "@/lib/compte";

export const dynamic = "force-dynamic";

export default async function Membre() {
  const compte = await exiger();
  const prochaine = RESERVATIONS.map((item) => ({ ...item, seance: seanceParId(item.seanceId) })).find(
    (item) => item.seance && ouverte(item.seance),
  );
  const deja = new Set(prochaine ? [prochaine.seanceId] : []);
  const possibles = SEANCES.filter((item) => ouverte(item) && !deja.has(item.id));
  return (
    <>
      <EnteteCompte compte={compte} marque="Club Ligne" href="/membre" />
      <div className="corps">
        <h1>Prochaine séance</h1>
        {prochaine?.seance ? (
          <article className="ligne" data-testid="prochaine">
            <span>
              <strong>{prochaine.seance.titre}</strong>
              <span className="meta">
                {prochaine.seance.jour}, {prochaine.seance.heure}. {prochaine.paire}
              </span>
            </span>
          </article>
        ) : (
          <p className="lead" data-testid="vide">
            Aucune séance confirmée.
          </p>
        )}
      </div>
      <div className="corps">
        <h2>Séances possibles</h2>
        {possibles.map((item) => {
          const reste = placesRestantes(item);
          const meta = `${item.jour}, ${item.heure}. ${libellePlaces(reste)}`;
          return (
            <div className={reste <= 0 ? "slot is-full" : "slot"} key={item.id} data-testid={`possible-${item.id}`}>
              <span className="when">{item.heure}</span>
              <span>
                <strong>{item.titre}</strong>
                <span className="meta">{meta}</span>
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}
