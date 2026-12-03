export default function Home() {
  return (
    <main className="wrap">
      <p className="mark">Decode</p>
      <div className="notice" role="status">
        <p>La promesse n’est pas encore publiée.</p>
      </div>
      <div className="actions">
        <button className="primary" type="button" data-testid="cta-demo" disabled>
          Voir la démo
        </button>
      </div>
    </main>
  );
}
