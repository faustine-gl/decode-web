"use client";

import { useEffect, useState } from "react";

export function NumeroTapis({ initial }: { initial: number | null }) {
  const [numero, setNumero] = useState(initial);

  useEffect(() => {
    const lire = (event: Event) => {
      const cible = event.target;
      if (!(cible instanceof HTMLInputElement) || cible.name !== "tapis" || !cible.checked) return;
      const valeur = Number(cible.value);
      if (Number.isInteger(valeur)) setNumero(valeur);
    };
    document.addEventListener("change", lire);
    return () => document.removeEventListener("change", lire);
  }, []);

  return <span data-testid="numero-tapis">{numero ? String(numero).padStart(2, "0") : ""}</span>;
}
