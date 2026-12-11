"use client";

import { useState } from "react";
import styles from "./plan-schematique.module.css";

export type PointPlan = { id: string; nom: string; texte: string };
export type EspacePlan = { id: string; nom: string; texte: string };

export type PlanSchematiqueContent = {
  fenetres: string;
  coach: string;
  entree: string;
  studio: string;
  points: readonly PointPlan[];
  espaces: readonly EspacePlan[];
};

function deux(numero: number) {
  return String(numero).padStart(2, "0");
}

export function PlanSchematique({ content }: { content: PlanSchematiqueContent }) {
  const [actif, setActif] = useState(content.espaces[0]?.id ?? "tapis");
  const textes = [...content.espaces, ...content.points];
  const courant = textes.find((item) => item.id === actif) ?? textes[0];
  const nom = (id: string, repli: string) => content.espaces.find((item) => item.id === id)?.nom ?? repli;

  function zone(id: string, label: string, classe: string) {
    return (
      <button type="button" className={`${styles.zone} ${classe}`} aria-pressed={actif === id} onClick={() => setActif(id)}>
        {label}
      </button>
    );
  }

  return (
    <div data-testid="plan-salle">
      <div className={styles.room}>
        <div className={styles.vitres} data-testid="vitres" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className={styles.legende}>{zone("fenetres", content.fenetres, styles.etiquette)}</div>
        <div className={styles.tapis} role="group" aria-label={content.espaces[0]?.nom}>
          {Array.from({ length: 12 }, (_, index) => {
            const numero = index + 1;
            return (
              <button
                key={numero}
                type="button"
                className={styles.marche}
                aria-pressed={actif === "tapis"}
                aria-label={`Tapis ${deux(numero)}`}
                onClick={() => setActif("tapis")}
              >
                <i className={styles.corps} />
                <b>{deux(numero)}</b>
              </button>
            );
          })}
        </div>
        <div className={styles.zones}>
          {zone("coach", content.coach, styles.coach)}
          {zone("plateau", nom("plateau", "Plateau"), styles.plateau)}
          {zone("force", nom("force", content.studio), styles.force)}
          {zone("recuperation", nom("recuperation", "Récupération"), styles.recuperation)}
          {zone("entree", content.entree, styles.entree)}
          {zone("vestiaires", nom("vestiaires", "Vestiaires"), styles.vestiaires)}
        </div>
      </div>
      <p className={styles.detail} aria-live="polite">
        {courant ? (
          <>
            <b>{courant.nom}.</b> {courant.texte}
          </>
        ) : null}
      </p>
      <ul className={styles.espaces}>
        {content.espaces.map((espace) => (
          <li key={espace.id}>
            <button type="button" aria-pressed={actif === espace.id} onClick={() => setActif(espace.id)}>
              <b>{espace.nom}</b>
              <span>{espace.texte}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
