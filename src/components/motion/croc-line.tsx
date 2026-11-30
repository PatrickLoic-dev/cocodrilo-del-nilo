"use client";

import { useRef } from "react";
import { gsap, motionOk, useGSAP } from "@/lib/gsap";

/**
 * Le trait prend corps, niveau T3 : le croc se dessine d'un seul trait, puis son œil s'ouvre.
 * Remplace la scène 3D des récits tant que les modèles glTF ne sont pas livrés (zéro WebGL).
 */
export function CrocLine({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap
          .timeline({ delay: 0.4 })
          .from("path", { drawSVG: "0%", duration: 1.6, stagger: 1, ease: "observe" })
          // Un trait de longueur nulle à bouts ronds dessine un point : invisible avant son départ
          .from("path", { opacity: 0, duration: 0.1, stagger: 1 }, 0)
          .from("circle", { scale: 0, transformOrigin: "50% 50%", duration: 0.3, ease: "strike" });
      });
    },
    { scope: ref },
  );

  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 420 120" fill="none" className={className}>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 78 C 40 60, 70 58, 100 64 L 150 52 C 170 48, 190 50, 205 58 C 240 44, 280 46, 320 60 C 350 70, 380 72, 410 66" />
        <path d="M100 64 C 104 74, 110 80, 120 84 L 210 86 C 240 88, 300 84, 340 76" />
      </g>
      <circle cx="128" cy="60" r="4" className="fill-vert" />
    </svg>
  );
}
