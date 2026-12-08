import { contenu } from "@/lib/content";

export default function Accueil() {
  const { site } = contenu();
  return (
    <main className="page">
      <h1>{site.nom}</h1>
    </main>
  );
}
