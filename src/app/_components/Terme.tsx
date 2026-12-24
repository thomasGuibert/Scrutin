"use client";

import { useId, useRef, useState } from "react";
import type { EntreeGlossaire } from "@/domain/glossaire";

// Terme du vocabulaire parlementaire souligné en pointillé : au survol, au
// focus clavier ou au toucher, une info-bulle donne une définition courte
// et un lien Wikipédia (cf. src/domain/glossaire.ts).
export function Terme({
  entree,
  children,
}: {
  entree: EntreeGlossaire;
  children: React.ReactNode;
}) {
  const id = useId();
  const racine = useRef<HTMLSpanElement>(null);
  const [decalage, setDecalage] = useState(0);

  // Garde l'info-bulle dans la fenêtre : décale vers la gauche quand le
  // terme est près du bord droit (mobile surtout).
  function recadrer() {
    const bulle = racine.current?.querySelector<HTMLElement>(".terme-bulle");
    if (!bulle) return;
    const marge = 8;
    const terme = racine.current!.getBoundingClientRect();
    const largeur = bulle.offsetWidth;
    const depassement = terme.left + largeur + marge - window.innerWidth;
    setDecalage(depassement > 0 ? Math.min(depassement, terme.left - marge) : 0);
  }

  return (
    <span
      ref={racine}
      className="terme"
      onMouseEnter={recadrer}
      onFocus={recadrer}
    >
      <span className="terme-mot" tabIndex={0} aria-describedby={id}>
        {children}
      </span>
      <span
        role="tooltip"
        id={id}
        className="terme-bulle"
        style={{ transform: `translateX(-${decalage}px)` }}
      >
        {entree.definition}{" "}
        <a href={entree.wikipedia} target="_blank" rel="noopener noreferrer">
          En savoir plus sur Wikipédia ↗
        </a>
      </span>
    </span>
  );
}
