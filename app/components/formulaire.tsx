"use client";

import Link from "next/link";
import { useState } from "react";
import { entrer, essayerDemo, inscrire } from "@/lib/actions";
import styles from "../app/connexion/connexion.module.css";

type Messages = Record<string, string>;

type Libelles = { email: string; motDePasse: string; entrer: string; inscrire: string; retour: string; demo: string };

export function Formulaire({
  erreur,
  messages,
  suite,
  libelles,
}: {
  erreur?: string;
  messages: Messages;
  suite: string;
  libelles: Libelles;
}) {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const incomplet = !email.trim() || motDePasse.length === 0;
  const message = erreur ? messages[erreur] : "";

  return (
    <>
      <form className={styles.studio} action={entrer} data-testid="form-login">
        <input type="hidden" name="suite" value={suite} />
        <label>
          {libelles.email}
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
          {libelles.motDePasse}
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
          <p className={styles.erreur} role="alert" data-testid="login-erreur">
            {message}
          </p>
        ) : null}
        <div className={styles.actions}>
          <button className={styles.primary} type="submit" data-testid="entrer" disabled={incomplet}>
            {libelles.entrer}
          </button>
          <button className={styles.quiet} type="submit" formAction={inscrire} data-testid="inscrire" disabled={incomplet}>
            {libelles.inscrire}
          </button>
          <Link href="/" className={styles.quiet} data-testid="retour-salle">
            {libelles.retour}
          </Link>
        </div>
      </form>
      <form className={styles.demo} action={essayerDemo} data-testid="form-demo">
        <input type="hidden" name="suite" value={suite} />
        <button className={styles.quiet} type="submit" data-testid="demo">
          {libelles.demo}
        </button>
      </form>
    </>
  );
}
