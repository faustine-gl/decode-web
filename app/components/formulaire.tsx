"use client";

import Link from "next/link";
import { useState } from "react";
import { entrer, essayerDemo, inscrire } from "@/lib/actions";

const TEXTES: Record<string, string> = {
  motdepasse: "Mauvais mot de passe.",
  existant: "Compte déjà existant.",
  adresse: "Cette adresse n’est pas acceptée.",
  pause: "Supabase est en pause. Rien n’a été créé.",
  essais: "Trop d’essais pour le moment. Rien n’a été créé.",
  confirme: "Compte créé. Confirmez l’e-mail, puis connectez-vous.",
  court: "Le mot de passe est trop court.",
  echec: "La connexion n’a pas abouti.",
};

export function Formulaire({ erreur }: { erreur?: string }) {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const incomplet = !email.trim() || motDePasse.length === 0;
  const message = erreur ? TEXTES[erreur] : "";

  return (
    <>
      <form className="studio" action={entrer} data-testid="form-login">
        <label>
          E-mail
          <input
            name="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            data-testid="email"
          />
        </label>
        <label>
          Mot de passe
          <input
            name="motdepasse"
            type="password"
            autoComplete="current-password"
            value={motDePasse}
            onChange={(event) => setMotDePasse(event.target.value)}
            data-testid="motdepasse"
          />
        </label>
        {message ? (
          <p className="meta" role="alert" data-testid="login-erreur">
            {message}
          </p>
        ) : null}
        <div className="actions">
          <button className="primary" type="submit" data-testid="entrer" disabled={incomplet}>
            Se connecter
          </button>
          <button className="quiet" type="submit" formAction={inscrire} data-testid="inscrire" disabled={incomplet}>
            Créer un compte
          </button>
          <Link href="/" className="quiet" data-testid="retour-salle">
            Retour
          </Link>
        </div>
      </form>
      <form action={essayerDemo} data-testid="form-demo">
        <button className="quiet" type="submit" data-testid="demo">
          Essayer avec un compte démo
        </button>
      </form>
    </>
  );
}
