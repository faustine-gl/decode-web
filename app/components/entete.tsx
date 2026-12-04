import Link from "next/link";
import { sortir } from "@/lib/actions";

export function EnteteSalle({ lien }: { lien?: boolean }) {
  return (
    <header className="top">
      <Link href="/" className="mark">
        Club Ligne
      </Link>
      {lien === false ? null : (
        <Link href="/connexion" className="quiet login" data-testid="login">
          Se connecter
        </Link>
      )}
    </header>
  );
}

export function EnteteCompte({
  compte,
  marque,
  href,
}: {
  compte: string;
  marque: string;
  href: string;
}) {
  return (
    <header className="top">
      <Link href={href} className="mark">
        {marque}
      </Link>
      <span className="session">
        <span data-testid="compte">{compte}</span>
        <form action={sortir}>
          <button className="quiet" type="submit" data-testid="deconnexion">
            Se déconnecter
          </button>
        </form>
      </span>
    </header>
  );
}
