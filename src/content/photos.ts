import type { StaticImageData } from "next/image";
import bijoux from "@/assets/photos/bijoux.jpg";
import crocodileMobile from "@/assets/photos/crocodile-mobile.jpg";
import crocodile from "@/assets/photos/crocodile.jpg";
import douala from "@/assets/photos/douala.jpg";
import equipe from "@/assets/photos/equipe.jpg";
import football from "@/assets/photos/football.jpg";
import goree from "@/assets/photos/goree.jpg";
import maison from "@/assets/photos/maison.jpg";
import montreal from "@/assets/photos/montreal.jpg";
import pirogues from "@/assets/photos/pirogues.jpg";
import reunion from "@/assets/photos/reunion.jpg";
import telephone from "@/assets/photos/telephone.jpg";
import travail from "@/assets/photos/travail.jpg";

/** Photothèque. Import statique : dimensions et aperçu flou générés au build. */
export const photos = {
  bijoux,
  crocodile,
  crocodileMobile,
  douala,
  equipe,
  football,
  goree,
  maison,
  montreal,
  pirogues,
  reunion,
  telephone,
  travail,
} satisfies Record<string, StaticImageData>;

export type PhotoKey = keyof typeof photos;
