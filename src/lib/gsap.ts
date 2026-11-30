"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Point d'entrée unique de GSAP : toujours importer depuis ce fichier.
 * Durées et courbes reprennent les tokens de la phase 03.4.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, CustomEase, DrawSVGPlugin);
  CustomEase.create("observe", "0.65,0,0.35,1");
  CustomEase.create("strike", "0.2,1.3,0.3,1");
  CustomEase.create("sortie", "0.16,1,0.3,1");
}

/** En secondes */
export const duration = {
  micro: 0.12,
  reduced: 0.15,
  ui: 0.22,
  nav: 0.3,
  lid: 0.7,
  wait: 1.5,
  strike: 0.3,
  count: 1.2,
} as const;

export const motionOk = "(prefers-reduced-motion: no-preference)";
export const prefersMotion = () => window.matchMedia(motionOk).matches;

export { Flip, gsap, ScrollTrigger, useGSAP };
