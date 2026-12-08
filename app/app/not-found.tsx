import Link from "next/link";
import { contenu } from "@/lib/content";

export default function NotFound() {
  const { textes } = contenu();
  return (
    <main className="page">
      <h1>{textes.absent.titre}</h1>
      <p>
        <Link href="/">{textes.absent.retour}</Link>
      </p>
    </main>
  );
}
