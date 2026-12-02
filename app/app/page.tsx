const etapes = [
  "Vous choisissez un créneau de 30 minutes.",
  "Vous recevez la confirmation.",
  "On regarde votre problème, pas une liste d’outils.",
];

export default function Home() {
  return (
    <main className="wrap">
      <p className="mark">Decode</p>
      <div className="notice" role="status">
        <p>La promesse n’est pas encore publiée.</p>
      </div>
      <div className="actions">
        <button className="primary" type="button" data-testid="cta-reserver" disabled>
          Réserver 30 minutes
        </button>
        <button className="quiet" type="button" data-testid="cta-demo" disabled>
          Voir la démo
        </button>
      </div>
      <ol className="beats">
        {etapes.map((ligne, index) => (
          <li key={ligne}>
            <b>{index + 1}</b>
            <span>{ligne}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
