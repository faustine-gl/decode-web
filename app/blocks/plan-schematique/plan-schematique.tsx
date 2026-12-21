"use client";

import { useState } from "react";
import styles from "./plan-schematique.module.css";

export type EspacePlan = { id: string; nom: string; texte: string };

export type PlanSchematiqueContent = {
  fenetres: string;
  coach: string;
  entree: string;
  studio: string;
  tapis: string;
  espaces: readonly EspacePlan[];
};

function deux(numero: number) {
  return String(numero).padStart(2, "0");
}

export function PlanSchematique({ content }: { content: PlanSchematiqueContent }) {
  const [actif, setActif] = useState(content.espaces[0]?.id ?? "tapis");
  const [numero, setNumero] = useState(1);
  const [annonce, setAnnonce] = useState("");
  const espace = content.espaces.find((item) => item.id === actif) ?? content.espaces[0];
  const nom = (id: string, repli: string) => content.espaces.find((item) => item.id === id)?.nom ?? repli;

  function choisirZone(id: string, annoncer = false) {
    setActif(id);
    setNumero(id === "tapis" ? 1 : 0);
    if (annoncer) setAnnonce(id === "tapis" ? `${content.tapis} 01` : nom(id, id));
  }

  function choisirTapis(valeur: number, annoncer = false) {
    setActif("tapis");
    setNumero(valeur);
    if (annoncer) setAnnonce(`${content.tapis} ${deux(valeur)}`);
  }

  function zone(id: string, label: string, classe: string) {
    return (
      <button
        type="button"
        className={`${styles.zone} ${classe}`}
        data-testid={`zone-${id}`}
        aria-pressed={actif === id}
        onMouseEnter={() => choisirZone(id)}
        onFocus={() => choisirZone(id, true)}
        onClick={() => choisirZone(id, true)}
      >
        {label}
      </button>
    );
  }

  const titre = actif === "tapis" && numero > 0 ? `${content.tapis} ${deux(numero)}` : espace?.nom;

  return (
    <div data-testid="plan-salle">
      <div className={styles.room}>
        <div className={styles.vitres} data-testid="vitres" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <p className={styles.legende}>{content.fenetres}</p>
        <div className={styles.tapis} role="group" aria-label={content.tapis}>
          {Array.from({ length: 12 }, (_, index) => {
            const valeur = index + 1;
            const allume = actif === "tapis" && numero === valeur;
            return (
              <button
                key={valeur}
                type="button"
                className={styles.marche}
                aria-pressed={allume}
                aria-label={`${content.tapis} ${deux(valeur)}`}
                onMouseEnter={() => choisirTapis(valeur)}
                onFocus={() => choisirTapis(valeur, true)}
                onClick={() => choisirTapis(valeur, true)}
              >
                <i className={styles.corps} />
                <b>{deux(valeur)}</b>
              </button>
            );
          })}
        </div>
        <div className={styles.zones}>
          <span className={`${styles.repere} ${styles.coach}`}>{content.coach}</span>
          {zone("plateau", nom("plateau", "Plateau"), styles.plateau)}
          {zone("force", nom("force", content.studio), styles.force)}
          {zone("recuperation", nom("recuperation", "Récupération"), styles.recuperation)}
          <span className={`${styles.repere} ${styles.entree}`}>{content.entree}</span>
          {zone("vestiaires", nom("vestiaires", "Vestiaires"), styles.vestiaires)}
        </div>
      </div>
      <p className={styles.detail} data-testid="legende-plan">
        {espace ? (
          <>
            <b>{titre}.</b> {espace.texte}
          </>
        ) : null}
      </p>
      <p className="sr" aria-live="polite">
        {annonce}
      </p>
      <ul className={styles.espaces} role="list">
        {content.espaces.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              data-testid={`carte-${item.id}`}
              aria-pressed={actif === item.id}
              onMouseEnter={() => choisirZone(item.id)}
              onFocus={() => choisirZone(item.id, true)}
              onClick={() => choisirZone(item.id, true)}
            >
              <b>{item.nom}</b>
              <span>{item.texte}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
