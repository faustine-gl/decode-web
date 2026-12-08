import { EnteteSalle } from "@/components/entete";
import { Formulaire } from "@/components/formulaire";

export default async function Connexion({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>;
}) {
  const { erreur } = await searchParams;
  return (
    <>
      <EnteteSalle lien={false} />
      <div className="corps">
        <h1>Se connecter</h1>
        <p className="lead">E-mail et mot de passe.</p>
        <Formulaire erreur={erreur} />
      </div>
    </>
  );
}
