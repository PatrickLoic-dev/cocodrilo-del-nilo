import type { Price } from "@/lib/money";
import type { PhotoKey } from "./photos";
import type { Faq } from "./villes";

export type EditionSlug = "oeuf" | "eclosion" | "rive" | "fleuve" | "maree" | "territoire";

export type Tier = {
  id: string;
  name: string;
  /** Un prix rend le palier commandable ; un texte (« sur devis ») renvoie vers le brief */
  price: Price | string;
  scope: string;
  delay: string;
};

export type Step = { mark?: string; title: string; text: string };

export type Edition = {
  slug: EditionSlug;
  code: string;
  name: string;
  what: string;
  price: Price;
  delay: string;
  /** Trois longueurs de description : brief, accueil, catalogue */
  short: string;
  pitch: string;
  description: string;
  intro: string;
  tiers: readonly [Tier, ...Tier[]];
  included: readonly string[];
  options: readonly string[];
  steps: readonly Step[];
  proof: { title: string; text: string; value: string; label: string; photo: PhotoKey; href: string };
  faq: readonly Faq[];
  closing: string;
  /** Mention du récapitulatif de commande */
  note?: string;
};

const TBC = "[PRIX À CONFIRMER]";
const CUSTOM = { id: "sur-mesure", name: "Sur mesure", price: "sur devis", delay: "selon le projet" } as const;

const webSteps: readonly Step[] = [
  { title: "Votre brief", text: "On cadre vos objectifs, votre public et vos contenus." },
  { title: "Maquette", text: "Vous validez le parcours et le design avant tout développement." },
  { title: "Développement", text: "Intégration, rédaction, optimisation SEO et GEO." },
  { title: "Mise en ligne", text: "Lancement, formation rapide et un mois de support." },
];

export const editions: readonly Edition[] = [
  {
    slug: "oeuf",
    code: "P1",
    name: "Œuf",
    what: "Logo & identité",
    price: { xof: 40000, cad: 100 },
    delay: "3 jours ouvrés",
    short: "Logo et identité visuelle.",
    pitch: "Logo et identité visuelle : 3 propositions, 2 retouches, tous formats.",
    description: "Trois propositions de logo, deux retouches, fichiers HD dans tous les formats.",
    intro:
      "Un logo et une identité visuelle qui rendent votre marque reconnaissable du premier coup d’œil, sur une enseigne comme sur un écran de téléphone.",
    tiers: [
      { id: "logo", name: "Logo", price: { xof: 40000, cad: 100 }, scope: "3 propositions", delay: "3 jours ouvrés" },
      { id: "identite", name: "Identité", price: TBC, scope: "logo + charte", delay: "7 jours ouvrés" },
      { id: "marque-complete", name: "Marque complète", price: TBC, scope: "naming + charte + supports", delay: "15 jours ouvrés" },
      { ...CUSTOM, scope: "selon vos besoins" },
    ],
    included: [
      "Trois pistes de logo",
      "Deux séries de retouches",
      "Déclinaisons couleur, noir et blanc",
      "Fichiers pour le web et l’impression",
      "Palette et typographies",
      "Mini-charte d’utilisation",
    ],
    options: ["Naming", "Cartes de visite", "Habillage réseaux sociaux", "Packaging"],
    steps: [
      { title: "Votre brief", text: "Votre histoire, vos clients, vos concurrents." },
      { title: "Pistes", text: "Trois directions de logo argumentées." },
      { title: "Retouches", text: "On affine la piste choisie avec vous." },
      { title: "Livraison", text: "Tous les fichiers et la mini-charte." },
    ],
    proof: {
      title: "Réalisé avec Œuf : Gazelle d'Or",
      text: "Naming et identité d’une bijouterie dakaroise, devenue la référence de sa catégorie sur Google au Sénégal.",
      value: "n°1",
      label: "sur Google au Sénégal · source : Cocodrilo del Nilo",
      photo: "bijoux",
      href: "/cas/gazelle-dor",
    },
    faq: [
      { question: "Combien de propositions vais-je recevoir ?", answer: "Trois pistes de logo, puis deux séries de retouches sur la piste choisie." },
      { question: "Vais-je recevoir les fichiers sources ?", answer: "Oui, aux formats web et impression, ainsi que les fichiers sources." },
      { question: "Pouvez-vous aussi trouver le nom ?", answer: "Oui, le naming est disponible en option." },
    ],
    closing: "Prêt à faire éclore votre marque ?",
  },
  {
    slug: "eclosion",
    code: "P2",
    name: "Éclosion",
    what: "Site vitrine",
    price: { xof: 300000, cad: 700 },
    delay: "10 jours ouvrés",
    short: "Site vitrine sur mesure.",
    pitch: "Site vitrine sur mesure, responsive, SEO et GEO de base.",
    description: "Site sur mesure et responsive, rédaction, SEO et GEO de base, hébergement et domaine offerts la 1re année.",
    intro:
      "Un site vitrine sur mesure, rapide sur mobile et pensé pour être trouvé — sur Google comme dans les réponses des IA.",
    tiers: [
      { id: "basique", name: "Basique", price: { xof: 300000, cad: 700 }, scope: "jusqu’à 5 pages", delay: "10 jours ouvrés" },
      { id: "economique", name: "Économique", price: { cad: 1200 }, scope: "jusqu’à 10 pages", delay: "20 jours ouvrés" },
      { id: "affaire", name: "Affaire", price: { cad: 2500 }, scope: "jusqu’à 20 pages", delay: "30 jours ouvrés" },
      { ...CUSTOM, scope: "pages illimitées" },
    ],
    included: [
      "Maquette UI/UX personnalisée",
      "Design responsive : mobile, tablette, ordinateur",
      "Rédaction web de vos services",
      "Optimisation SEO et GEO de base",
      "Formulaires de contact et de devis",
      "Boutons d’appel, e-mail et réseaux sociaux",
      "Galerie jusqu’à 20 images",
      "Animations légères",
      "Hébergement et nom de domaine offerts la première année",
      "Maintenance et support pendant 1 mois",
    ],
    options: ["Version multilingue", "Blog professionnel", "Newsletter", "Témoignages clients"],
    steps: webSteps,
    proof: {
      title: "Réalisé avec Éclosion : immobilier & import-export",
      text: "Vente, location, construction et commerce général réunis sur un seul site vitrine, pensé pour être consulté sur mobile.",
      value: "10",
      label: "jours ouvrés pour un site Basique",
      photo: "maison",
      href: "/cas",
    },
    faq: [
      { question: "Mon site sera-t-il adapté aux mobiles ?", answer: "Oui, chaque site est conçu d’abord pour le mobile, puis pour tablette et ordinateur." },
      { question: "L’hébergement est-il compris ?", answer: "Oui : hébergement et nom de domaine sont offerts la première année." },
      { question: "Que se passe-t-il après la mise en ligne ?", answer: "Vous avez un mois de maintenance et de support. Ensuite, l’infogérance est disponible sur devis." },
      { question: "Comment choisir mon palier ?", answer: "Le nombre de pages guide le choix : 5, 10 ou 20. Au-delà, optez pour le sur mesure." },
    ],
    closing: "Prêt pour votre Éclosion ?",
    note: "Hébergement et domaine offerts la première année.",
  },
  {
    slug: "rive",
    code: "P3",
    name: "Rive",
    what: "E-commerce",
    price: { xof: 600000, cad: 1500 },
    delay: "20 jours ouvrés",
    short: "Boutique e-commerce.",
    pitch: "Boutique e-commerce : paiement, catalogue, suivi des commandes.",
    description: "Boutique avec paiement, catalogue jusqu’à 20 produits, suivi des commandes et SEO avancé.",
    intro:
      "Une boutique en ligne qui vend pendant que vous dormez : paiement Wave, Orange Money, PayPal ou carte, livraison locale et suivi des commandes.",
    tiers: [
      { id: "lancement", name: "Lancement", price: { xof: 600000, cad: 1500 }, scope: "jusqu’à 50 produits", delay: "20 jours ouvrés" },
      { id: "croissance", name: "Croissance", price: TBC, scope: "jusqu’à 300 produits", delay: "30 jours ouvrés" },
      { id: "catalogue", name: "Catalogue", price: TBC, scope: "produits illimités", delay: "45 jours ouvrés" },
      { ...CUSTOM, scope: "marketplace, B2B…" },
    ],
    included: [
      "Boutique sur mesure, pensée mobile",
      "Paiements Wave, Orange Money, PayPal et carte",
      "Fiches produits optimisées SEO",
      "Gestion des stocks et commandes",
      "Zones et frais de livraison",
      "Formation à la gestion de la boutique",
      "Hébergement et domaine la première année",
      "Support pendant 1 mois",
    ],
    options: ["Photos produits", "Rédaction des fiches", "Campagnes Meta Ads", "Programme de fidélité"],
    steps: webSteps,
    proof: {
      title: "Réalisé avec Rive : Gazelle d'Or",
      text: "Une boutique de bijoux sur mesure, du catalogue au paiement mobile.",
      value: "+245 %",
      label: "de ROI · source : Cocodrilo del Nilo",
      photo: "bijoux",
      href: "/cas/gazelle-dor",
    },
    faq: [
      { question: "Quels moyens de paiement ?", answer: "Wave, Orange Money, PayPal et carte bancaire selon votre pays." },
      { question: "Puis-je gérer la boutique seul ?", answer: "Oui, une formation est incluse et le tableau de bord est en français." },
      { question: "La livraison est-elle gérée ?", answer: "Vous définissez vos zones et frais ; on peut connecter un livreur local." },
    ],
    closing: "Prêt à vendre en ligne ?",
    note: "Hébergement et domaine offerts la première année.",
  },
  {
    slug: "fleuve",
    code: "P4",
    name: "Fleuve",
    what: "App mobile",
    price: { xof: 1300000, cad: 3200 },
    delay: "45 jours ouvrés",
    short: "Application iOS et Android.",
    pitch: "Application mobile iOS et Android, sur mesure.",
    description: "Application iOS et Android : API, notifications, géolocalisation, 3 mois de support.",
    intro:
      "Une application iOS et Android pour fidéliser vos clients, vendre ou organiser votre activité, avec un back-office simple à piloter.",
    tiers: [
      { id: "mvp", name: "MVP", price: { xof: 1300000, cad: 3200 }, scope: "5 écrans clés", delay: "45 jours ouvrés" },
      { id: "produit", name: "Produit", price: TBC, scope: "15 écrans + back-office", delay: "90 jours ouvrés" },
      { id: "plateforme", name: "Plateforme", price: TBC, scope: "app + web + API", delay: "selon le projet" },
      { ...CUSTOM, scope: "selon vos besoins" },
    ],
    included: [
      "Ateliers produit et parcours",
      "Maquettes UI/UX testées",
      "Développement iOS et Android",
      "Back-office de gestion",
      "Publication sur les stores",
      "Notifications push",
      "Statistiques d’usage",
      "Support pendant 1 mois",
    ],
    options: ["Paiement mobile intégré", "Mode hors connexion", "Multilingue", "Maintenance évolutive"],
    steps: [
      { title: "Atelier", text: "On priorise les fonctionnalités qui comptent." },
      { title: "Prototype", text: "Un prototype cliquable testé avec vos utilisateurs." },
      { title: "Développement", text: "Sprints de deux semaines, démo à chaque fin de sprint." },
      { title: "Publication", text: "Mise sur les stores et suivi des premiers usages." },
    ],
    proof: {
      title: "Réalisé avec Fleuve : réseau football",
      text: "Une application pour réunir joueurs, clubs et recruteurs d’un réseau du football africain.",
      value: "iOS + Android",
      label: "une seule base de code",
      photo: "football",
      href: "/cas",
    },
    faq: [
      { question: "Combien de temps pour une app ?", answer: "Comptez 45 jours ouvrés pour un MVP, davantage selon le périmètre." },
      { question: "Qui publie l’app sur les stores ?", answer: "Nous, sur vos comptes développeur Apple et Google." },
      { question: "Et après la publication ?", answer: "Un mois de support, puis une maintenance évolutive sur devis." },
    ],
    closing: "Prêt à lancer votre app ?",
  },
  {
    slug: "maree",
    code: "P5",
    name: "Marée",
    what: "Réseaux sociaux",
    price: { xof: 100000, cad: 250, monthly: true },
    delay: "mensuel",
    short: "Gestion de vos réseaux sociaux.",
    pitch: "Gestion de vos réseaux : 3 contenus par semaine, modération, rapport.",
    description: "Une page gérée, 3 contenus par semaine, modération et rapport mensuel.",
    intro:
      "Vos réseaux sociaux animés chaque semaine : calendrier éditorial, visuels, vidéos courtes et réponses à votre communauté.",
    tiers: [
      { id: "presence", name: "Présence", price: { xof: 100000, cad: 250, monthly: true }, scope: "2 réseaux · 8 publications", delay: "mensuel" },
      { id: "rythme", name: "Rythme", price: TBC, scope: "3 réseaux · 16 publications", delay: "mensuel" },
      { id: "influence", name: "Influence", price: TBC, scope: "4 réseaux · 24 publications + vidéos", delay: "mensuel" },
      { ...CUSTOM, scope: "campagnes et influence" },
    ],
    included: [
      "Calendrier éditorial mensuel",
      "Création des visuels",
      "Rédaction des légendes",
      "Publication et programmation",
      "Modération des commentaires",
      "Rapport mensuel",
    ],
    options: ["Vidéos courtes", "Campagnes publicitaires", "Shooting photo", "Partenariats influenceurs"],
    steps: [
      { title: "Audit", text: "On analyse vos comptes et ceux de vos concurrents." },
      { title: "Ligne éditoriale", text: "Ton, formats, rythme : on fixe le cap." },
      { title: "Production", text: "Visuels et textes validés avant publication." },
      { title: "Bilan", text: "Chaque mois, des chiffres et des ajustements." },
    ],
    proof: {
      title: "Réalisé avec Marée",
      text: "Cas client réseaux sociaux et chiffres : [À FOURNIR].",
      value: "—",
      label: "résultats à documenter",
      photo: "telephone",
      href: "/cas",
    },
    faq: [
      { question: "Sans engagement ?", answer: "Durée minimale : [À CONFIRMER]." },
      { question: "Qui valide les publications ?", answer: "Vous, chaque mois, avant la mise en ligne." },
      { question: "Le budget publicitaire est-il compris ?", answer: "Non, il est facturé à part et vous gardez la main dessus." },
    ],
    closing: "Prêt à faire monter la Marée ?",
  },
  {
    slug: "territoire",
    code: "P6",
    name: "Territoire",
    what: "The 360 Way",
    price: { cad: 636, monthly: true },
    delay: "3 · 6 · 12 mois",
    short: "Accompagnement 360° sur 3 à 12 mois.",
    pitch: "The 360 Way : stratégie, marque, contenus et ROI sur 3, 6 ou 12 mois.",
    description: "Stratégie, marque, contenus et mesure du ROI sur 3, 6 ou 12 mois.",
    intro:
      "The 360 Way : une équipe dédiée qui pilote votre marque, votre site et votre acquisition sur 3, 6 ou 12 mois.",
    tiers: [
      { id: "3-mois", name: "3 mois", price: { cad: 636, monthly: true }, scope: "diagnostic + lancement", delay: "3 mois" },
      { id: "6-mois", name: "6 mois", price: TBC, scope: "croissance accompagnée", delay: "6 mois" },
      { id: "12-mois", name: "12 mois", price: TBC, scope: "partenariat annuel", delay: "12 mois" },
      { id: "institutions", name: "Institutions", price: "sur devis", scope: "appel d’offres", delay: "selon le projet" },
    ],
    included: [
      "Diagnostic 360° de votre marque",
      "Plan d’action trimestriel",
      "Chef de projet dédié",
      "Branding, site et réseaux",
      "SEO, GEO et campagnes",
      "Comité mensuel et rapport",
    ],
    options: ["Formation des équipes", "Événementiel", "Relations presse", "Études de marché"],
    steps: [
      { mark: "A", title: "Affût", text: "On observe votre marché, vos clients, vos chiffres." },
      { mark: "B", title: "Bascule", text: "On choisit les leviers qui comptent." },
      { mark: "C", title: "Frappe", text: "On exécute vite, ensemble." },
      { mark: "D", title: "Digestion", text: "On mesure, on ajuste, on recommence." },
    ],
    proof: {
      title: "Réalisé avec Territoire",
      text: "Gazelle d'Or : naming, identité, e-commerce, storytelling et référencement, orchestrés par une seule équipe.",
      value: "+400",
      // La maquette indiquait « clients en ligne » ; la donnée sourcée (récit Gazelle d'Or) compte des visiteurs
      label: "visiteurs uniques par mois · source : Cocodrilo del Nilo",
      photo: "reunion",
      href: "/cas/gazelle-dor",
    },
    faq: [
      { question: "Pour quelle taille d’entreprise ?", answer: "PME, marques établies et institutions qui veulent un partenaire unique." },
      { question: "Peut-on commencer par 3 mois ?", answer: "Oui, c’est le format le plus courant pour démarrer." },
      { question: "Qui sera mon interlocuteur ?", answer: "Un chef de projet dédié, joignable sur WhatsApp." },
    ],
    closing: "Prêt à prendre du Territoire ?",
  },
];

export const findEdition = (slug: string | undefined) => editions.find((e) => e.slug === slug);

/* ---------- Page catalogue ---------- */

export const addOns = [
  { title: "Audit web, SEO & GEO", text: "Diagnostic complet, feuille de route priorisée.", price: "sur devis" },
  { title: "Rédaction SEO", text: "Articles de blog à forte valeur SEO.", price: "dès 20 $ CA" },
  { title: "Maintenance & infogérance", text: "Mises à jour, sécurité, suivi des performances.", price: "sur devis" },
  { title: "Objet « Grand Crocodile du Nil »", text: "T-shirt édition limitée, Maison Terre Mère.", price: "100 $ CA · [À DÉCIDER]" },
] as const;

/** Une valeur par édition, dans l'ordre P1 → P6 */
export const comparison = [
  { label: "Ce que vous recevez", values: ["Logo + identité", "Site vitrine", "Boutique en ligne", "App iOS + Android", "Gestion d’une page", "Accompagnement 360°"] },
  { label: "Délai", values: ["3 jours", "10 jours", "20 jours", "45 jours", "Mensuel", "3 · 6 · 12 mois"] },
  { label: "Support inclus", values: ["2 retouches", "1 mois", "2 mois", "3 mois", "Rapport mensuel", "Reporting mensuel"] },
  { label: "SEO / GEO", values: ["—", "De base", "Avancé", "App store", "—", "Inclus"] },
  { label: "Hébergement", values: ["—", "1re année offerte", "Inclus", "—", "—", "Inclus"] },
] as const;

export const editionsFaq: readonly Faq[] = [
  { question: "Quels moyens de paiement acceptez-vous ?", answer: "Wave, Orange Money, PayPal et virement." },
  { question: "L’hébergement est-il compris ?", answer: "Oui pour Éclosion : hébergement et nom de domaine sont offerts la première année. Il est inclus dans Rive et Territoire." },
  { question: "Combien de temps faut-il ?", answer: "De 3 jours ouvrés pour un logo à 45 jours ouvrés pour une application mobile. Le délai exact est confirmé après votre brief." },
  { question: "La publicité payante est-elle incluse dans Territoire ?", answer: "Non, le budget publicitaire est facturé séparément." },
  { question: "Et si mon projet ne rentre dans aucune édition ?", answer: "Chaque édition existe en version sur mesure. Décrivez votre besoin dans Votre brief." },
];
