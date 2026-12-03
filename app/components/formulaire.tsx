"use client";

import Link from "next/link";
import { useState } from "react";
import { entrer } from "@/lib/actions";

export function Formulaire({ erreur }: { erreur: boolean }) {
  const [email, setEmail] = useState("");
  return (
    <form className="studio" action={entrer} data-testid="form-login">
      <label>
        E-mail
        <input
          name="email"
          type="email"
          autoComplete="off"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          data-testid="email"
        />
      </label>
      {erreur ? (
        <p className="meta" role="alert" data-testid="login-erreur">
          Cet e-mail n’est pas un compte du club.
        </p>
      ) : null}
      <p className="meta">Membre : lea@ligne.club. Salle : salle@ligne.club</p>
      <div className="actions">
        <button className="primary" type="submit" data-testid="entrer" disabled={!email.trim()}>
          Entrer
        </button>
        <Link href="/" className="quiet" data-testid="retour-salle">
          Retour
        </Link>
      </div>
    </form>
  );
}
