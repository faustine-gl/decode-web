import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap">
      <h1>Cette page n’existe pas.</h1>
      <p>
        <Link href="/">Retour à l’accueil</Link>
      </p>
    </main>
  );
}
