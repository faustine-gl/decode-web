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

  function zone(id: string, nom: string) {
    return (
      <button type="button" className={styles.zone} aria-pressed={actif === id} onClick={() => setActif(id)}>
        {nom}
      </button>
    );
  }

  return (
    <div data-testid="plan-salle">
      <div className={styles.room}>
        <span className={styles.fenetres} />
        {zone("fenetres", content.fenetres)}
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
        <div className={styles.bande}>
          {zone("coach", content.coach)}
          {zone("plateau", content.espaces.find((item) => item.id === "plateau")?.nom ?? "Plateau")}
          {zone("force", content.studio)}
        </div>
        <div className={styles.bande}>
          {zone("recuperation", content.espaces.find((item) => item.id === "recuperation")?.nom ?? "Récupération")}
          {zone("entree", content.entree)}
          {zone("vestiaires", content.espaces.find((item) => item.id === "vestiaires")?.nom ?? "Vestiaires")}
        </div>
      </div>
      <p className={styles.detail} aria-live="polite">
        {courant ? (
          <>
            <b>{courant.id === "force" ? content.studio : courant.nom}.</b> {courant.texte}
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
