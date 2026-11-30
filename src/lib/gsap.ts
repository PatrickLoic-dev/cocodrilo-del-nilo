"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Point d'entrée unique de GSAP : toujours importer depuis ce fichier.
 * Il anime uniquement la navigation ; le sommaire des articles n'utilise que ScrollTrigger,
 * pour repérer la section lue.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, CustomEase);
  CustomEase.create("sortie", "0.16,1,0.3,1");
}

/** En secondes */
export const duration = {
  reduced: 0.15,
  ui: 0.22,
  nav: 0.3,
} as const;

export const prefersMotion = () => window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

export { Flip, gsap, ScrollTrigger, useGSAP };
