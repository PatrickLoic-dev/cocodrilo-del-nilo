import type { PhotoKey } from "./photos";
import type { City } from "./villes";

/** Données transverses : identité, navigation, pied de page. */

export const site = {
  name: "Cocodrilo del Nilo",
  url: "https://www.cocodrilodelnilo.com",
  description:
    "Branding, sites, e-commerce, applications et marketing pour les marques qui veulent prendre position en Afrique et au-delà. Dakar, Douala, Montréal.",
  payments: "Wave · Orange Money · PayPal",
} as const;

export type NavLink = { label: string; href: string };
export type NavPanel = "services" | "villes";

/** « Services » et « Villes » ouvrent un panneau ; les autres entrées sont des liens */
export const mainNav: readonly (NavLink | { label: string; panel: NavPanel })[] = [
  { label: "Cas clients", href: "/cas" },
  { label: "Services", panel: "services" },
  { label: "Éditions", href: "/editions" },
  { label: "Méthode 360", href: "/methode" },
  { label: "Journal", href: "/journal" },
  { label: "Villes", panel: "villes" },
];

export const mobileNav: readonly NavLink[] = [
  { label: "Cas clients", href: "/cas" },
  { label: "Services", href: "/dakar#services" },
  { label: "Éditions", href: "/editions" },
  { label: "Méthode 360", href: "/methode" },
  { label: "Journal", href: "/journal" },
];

export const serviceMenu: readonly { title: string; links: readonly NavLink[] }[] = [
  {
    title: "Créer",
    links: [
      { label: "Création de logo", href: "/editions/oeuf" },
      { label: "Identité visuelle", href: "/editions/oeuf" },
      { label: "Design graphique", href: "/brief" },
    ],
  },
  {
    title: "Construire",
    links: [
      { label: "Site vitrine", href: "/dakar/creation-site-vitrine" },
      { label: "Boutique e-commerce", href: "/editions/rive" },
      { label: "Développement web", href: "/brief" },
      { label: "Application mobile", href: "/editions/fleuve" },
    ],
  },
  {
    title: "Faire grandir",
    links: [
      { label: "Audit web & SEO / GEO", href: "/brief" },
      { label: "Marketing digital", href: "/brief" },
      { label: "Réseaux sociaux", href: "/editions/maree" },
      { label: "The 360 Way", href: "/methode" },
    ],
  },
];

export const serviceMenuPhoto: PhotoKey = "travail";

/** Seul le français est en ligne ; les autres langues restent à l'état « Bientôt » */
export const languages = [
  { code: "FR", lang: "fr", label: "Français", live: true },
  { code: "EN", lang: "en", label: "English", live: false },
  { code: "WO", lang: "wo", label: "Wolof (accents)", live: false },
] as const;

/** Sans `href`, la page n'existe pas encore : l'entrée reste en gris, non cliquable */
export const footerNav: readonly { label: string; href?: string }[] = [
  { label: "Éditions", href: "/editions" },
  { label: "Services", href: "/dakar#services" },
  { label: "Cas clients", href: "/cas" },
  { label: "Méthode 360", href: "/methode" },
  { label: "Journal", href: "/journal" },
  { label: "Affiliation", href: "/affiliation" },
  { label: "FAQ", href: "/faq" },
  { label: "À propos", href: "/a-propos" },
  { label: "Confidentialité" },
  { label: "Conditions" },
];

export const telHref = (city: City) => `tel:+${city.dial}`;

export const whatsAppHref = (city: City, text?: string) =>
  `https://wa.me/${city.dial}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
