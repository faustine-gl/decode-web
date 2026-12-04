import Link from "next/link";
import { EnteteSalle } from "@/components/entete";

const FORMULES = [
  ["formule-séance", "Séance d'essai", "Un cours."],
  ["formule-carte", "Carte de séances", "Plusieurs cours."],
  ["formule-abonnement", "Abonnement", "Les cours de la salle."],
] as const;

export default function Offres() {
  return (
    <>
      <EnteteSalle />
      <div className="corps">
        <h1>Les formules</h1>
        <p className="lead">Les formules de Club Ligne.</p>
        <div>
          {FORMULES.map(([id, nom, texte]) => (
            <article className="slot" key={id} data-testid={id}>
              <span>
                <strong>{nom}</strong>
                <span className="meta">{texte}</span>
              </span>
            </article>
          ))}
        </div>
        <p className="meta" data-testid="option-paire">
          Essayer une paire pendant le cours est une option. Le cours se fait aussi sans paire.
        </p>
        <div className="actions">
          <Link href="/" className="quiet" data-testid="retour-salle">
            Retour
          </Link>
        </div>
      </div>
    </>
  );
}
