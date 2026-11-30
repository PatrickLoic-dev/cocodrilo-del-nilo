import type { PhotoKey } from "./photos";

export const caseTags = ["Branding", "Site vitrine", "E-commerce", "Application"] as const;
export type CaseTag = (typeof caseTags)[number];

export type Case = {
  slug: string;
  num: string;
  name: string;
  photo: PhotoKey;
  alt: string;
  tags: readonly CaseTag[];
  /** Liste filtrable de /cas */
  meta: string;
  text: string;
  proof: string;
  /** Mêmes cartes, textes adaptés à chaque page */
  index: { kicker: string; text: string };
  home: { kicker: string; text: string };
  service: { kicker: string; text: string };
  city: string;
  /** Le récit existe : la carte devient un lien, sinon elle affiche « Bientôt » */
  hasStory?: boolean;
};

export const cases: readonly Case[] = [
  {
    slug: "gazelle-dor",
    num: "01",
    name: "Gazelle d'Or",
    photo: "bijoux",
    alt: "Boucles d’oreilles en or",
    tags: ["Branding", "E-commerce"],
    meta: "Dakar · branding & e-commerce",
    text: "Naming, identité visuelle et boutique en ligne sur mesure pour une bijouterie artisanale.",
    proof: "+245 % de ROI · n°1 sur Google au Sénégal",
    index: { kicker: "Dakar · e-commerce", text: "+245 % de ROI · n°1 sur Google au Sénégal" },
    home: {
      kicker: "01 · Bijouterie · branding & e-commerce",
      text: "Naming, identité visuelle et boutique en ligne sur mesure pour une bijouterie artisanale de Dakar.",
    },
    service: { kicker: "E-commerce", text: "Naming, identité visuelle et boutique en ligne sur mesure." },
    city: "Bijouterie · branding & e-commerce · n°1 sur Google au Sénégal",
    hasStory: true,
  },
  {
    slug: "reseau-football",
    num: "02",
    name: "Réseau football",
    photo: "football",
    alt: "Match de football sur terrain synthétique",
    tags: ["Branding", "Site vitrine", "Application"],
    meta: "Dakar · site vitrine + app",
    text: "Identité de marque, site vitrine et application mobile pour un réseau du football africain.",
    proof: "Identité · site · application",
    index: { kicker: "Dakar · site + app", text: "Identité, site vitrine, application" },
    home: {
      kicker: "02 · Plateforme · site vitrine + app",
      text: "Identité de marque, site vitrine et application mobile pour un réseau du football africain.",
    },
    service: { kicker: "Site vitrine + app", text: "Identité, site vitrine et application pour un réseau du football africain." },
    city: "Plateforme · site vitrine + application",
  },
  {
    slug: "immobilier-import-export",
    num: "03",
    name: "Immobilier & import-export",
    photo: "maison",
    alt: "Maison contemporaine avec piscine",
    tags: ["Site vitrine"],
    meta: "Dakar · site vitrine",
    text: "Vente, location, construction et commerce général réunis sur un seul site.",
    proof: "Site vitrine · rédaction web",
    index: { kicker: "Dakar · site vitrine", text: "Site vitrine, rédaction web" },
    home: {
      kicker: "03 · Services · site vitrine",
      text: "Vente, location, construction et commerce général réunis sur un seul site, pensé pour le mobile.",
    },
    service: { kicker: "Site vitrine", text: "Vente, location, construction et commerce général sur un seul site." },
    city: "Services · site vitrine",
  },
];

export const caseHref = (item: Case) => (item.hasStory ? `/cas/${item.slug}` : undefined);

export const homeProofs = [
  { value: "+245 %", label: "d'évolution du retour sur investissement" },
  { value: "+79 %", label: "de visiteurs venus des moteurs de recherche" },
  { value: "+400", label: "visiteurs uniques par mois depuis Google" },
  { value: "n°1", label: "sur Google au Sénégal, dont « bijoux or Dakar »" },
] as const;

/** Récit Gazelle d'Or : chiffres sourcés et datés */
export const gazelle = {
  services: ["Naming", "Identité visuelle", "E-commerce sur mesure", "Storytelling", "SEO & GEO"],
  moves: [
    { title: "Un nom et une signature", text: "Création du nom Gazelle d’Or, puis d’une identité visuelle qui valorise l’artisanat et le précieux." },
    { title: "Une boutique qui rassure", text: "Un e-commerce sur mesure, une navigation fluide et des fiches produits qui racontent l’histoire de l’artisan." },
    { title: "Être trouvé, puis cité", text: "Rédaction optimisée SEO et GEO pour se classer sur les requêtes stratégiques et être recommandé par les moteurs d’IA." },
  ],
  results: [
    { value: "+245 %", label: "d’évolution du retour sur investissement" },
    { value: "+79 %", label: "de visiteurs organiques" },
    { value: "+400", label: "visiteurs uniques par mois depuis les moteurs" },
    { value: "+84 %", label: "d’impressions dans les résultats de recherche" },
    { value: "+87 %", label: "d’engagement de l’audience en ligne" },
  ],
  queries: [
    "bijouterie artisanale",
    "chaîne or Dakar",
    "bague alliance or",
    "collier femme Dakar",
    "chaîne or Sénégal",
    "alliances de mariage",
    "bague mariage or",
    "alliance or Dakar",
    "chevalière homme Dakar",
    "bijoux or Dakar",
  ],
} as const;
