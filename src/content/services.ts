import type { EditionSlug } from "./editions";
import type { CitySlug, Faq } from "./villes";

/**
 * Seul « Site vitrine à Dakar » a sa page. Les autres services mènent à l'édition
 * correspondante, ou au brief quand aucune édition ne les couvre.
 */
export type Service = { label: string; href: string; cityPages?: Partial<Record<CitySlug, string>> };

export const services: readonly Service[] = [
  { label: "Création de logo", href: "/editions/oeuf" },
  { label: "Identité visuelle", href: "/editions/oeuf" },
  { label: "Design graphique", href: "/brief" },
  { label: "Site vitrine", href: "/editions/eclosion", cityPages: { dakar: "/dakar/creation-site-vitrine" } },
  { label: "Boutique e-commerce", href: "/editions/rive" },
  { label: "Développement web", href: "/brief" },
  { label: "Design responsive", href: "/editions/eclosion" },
  { label: "Application mobile", href: "/editions/fleuve" },
  { label: "Audit web & SEO", href: "/brief" },
  { label: "Référencement SEO / GEO", href: "/brief" },
  { label: "Marketing digital", href: "/brief" },
  { label: "Réseaux sociaux", href: "/editions/maree" },
];

export const serviceHref = (service: Service, city: CitySlug) => service.cityPages?.[city] ?? service.href;

export type ServiceDetail = {
  slug: string;
  city: CitySlug;
  edition: EditionSlug;
  title: string;
  intro: string;
  cta: string;
  audiences: readonly { title: string; text: string }[];
  deliverables: string;
  process: readonly { title: string; text: string }[];
  cases: readonly string[];
  faq: readonly Faq[];
  /** Services absents du bloc « Nos autres services » : la page courante et ses doublons */
  exclude: readonly string[];
  closing: string;
};

/** Service × ville : gabarit unique, ajouter une entrée génère la page. */
export const serviceDetails: readonly ServiceDetail[] = [
  {
    slug: "creation-site-vitrine",
    city: "dakar",
    edition: "eclosion",
    title: "Création de site vitrine",
    intro: "Un site intuitif et rapide qui présente votre activité, rassure vos visiteurs et transforme les visites en demandes de devis.",
    cta: "Votre brief pour un site vitrine",
    audiences: [
      { title: "Site catalogue", text: "Présentez vos produits ou réalisations sans passer par la vente en ligne." },
      { title: "Site portfolio", text: "Pour les créatifs et artisans qui vendent d’abord leur savoir-faire." },
      { title: "Site vitrine PME", text: "Services, équipe, zone d’intervention et formulaire de devis : l’essentiel, bien fait." },
    ],
    deliverables:
      "Maquette UI/UX personnalisée, design responsive, rédaction de vos pages, SEO et GEO de base, formulaires de contact et de devis, hébergement et domaine offerts la première année.",
    process: [
      { title: "Brief", text: "Objectifs, public, contenus." },
      { title: "Maquette", text: "Vous validez avant le développement." },
      { title: "Développement", text: "Intégration, textes, SEO et GEO." },
      { title: "Lancement", text: "Mise en ligne et un mois de support." },
    ],
    cases: ["immobilier-import-export", "reseau-football"],
    faq: [
      { question: "Combien coûte un site vitrine à Dakar ?", answer: "À partir de 300 000 XOF pour le palier Basique (jusqu’à 5 pages). Les paliers Économique et Affaire couvrent 10 et 20 pages." },
      { question: "En combien de temps est-il en ligne ?", answer: "10 jours ouvrés pour un site Basique, 20 à 30 jours pour les paliers supérieurs." },
      { question: "Mon site sera-t-il bien référencé ?", answer: "Il est livré avec une optimisation SEO et GEO de base, pensée pour Google et pour les réponses des IA." },
      { question: "Puis-je le modifier moi-même ?", answer: "Oui, une prise en main est prévue à la mise en ligne. [Outil d’édition À CONFIRMER]" },
    ],
    exclude: ["Site vitrine", "Référencement SEO / GEO"],
    closing: "Votre site vitrine, en 10 jours.",
  },
];
