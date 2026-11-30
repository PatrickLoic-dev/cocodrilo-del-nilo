import type { Currency } from "@/lib/money";
import type { PhotoKey } from "./photos";

export type CitySlug = "dakar" | "douala" | "montreal";

export type Faq = { question: string; answer: string };

export type City = {
  slug: CitySlug;
  name: string;
  country: string;
  currency: Currency;
  currencyName: string;
  address: string;
  shortAddress: string;
  phone: string;
  /** Chiffres seuls, indicatif compris : sert à tel: et à wa.me */
  dial: string;
  hasWhatsApp: boolean;
  photo: PhotoKey;
  alt: string;
  /** Photo du bandeau « Une équipe sur place » */
  teamPhoto: PhotoKey;
  intro: string;
  english?: string;
  casesTitle: string;
  faq: readonly Faq[];
};

export const cities: readonly [City, ...City[]] = [
  {
    slug: "dakar",
    name: "Dakar",
    country: "Sénégal",
    currency: "XOF",
    currencyName: "francs CFA (XOF)",
    address: "Dieuppeul 4, Dakar, Sénégal",
    shortAddress: "Dieuppeul 4, Dakar",
    phone: "+221 78 754 47 23",
    dial: "221787544723",
    hasWhatsApp: true,
    photo: "pirogues",
    alt: "Pirogues au bord de l’eau, à Dakar",
    teamPhoto: "goree",
    intro: "Notre agence de Dieuppeul accompagne les marques sénégalaises, du premier logo à la stratégie 360°.",
    casesTitle: "Ils nous ont confié leur marque",
    faq: [
      { question: "Puis-je payer avec Wave ou Orange Money ?", answer: "Oui, Wave, Orange Money et PayPal sont acceptés." },
      { question: "Peut-on se rencontrer à l’agence ?", answer: "Oui, à Dieuppeul 4. Horaires d’ouverture : [À FOURNIR]." },
      { question: "Travaillez-vous avec les petites entreprises ?", answer: "Oui, les éditions démarrent à 40 000 XOF pour un logo." },
    ],
  },
  {
    slug: "douala",
    name: "Douala",
    country: "Cameroun",
    currency: "XAF",
    currencyName: "francs CFA (XAF)",
    address: "Carrefour Yoro Joss, Douala, Cameroun",
    shortAddress: "Carrefour Yoro Joss, Douala",
    phone: "+237 6 87 72 85 75",
    dial: "237687728575",
    hasWhatsApp: true,
    photo: "douala",
    alt: "Rue animée de Douala",
    teamPhoto: "equipe",
    intro: "Depuis le carrefour Yoro Joss, nous aidons les entreprises camerounaises à prendre position en ligne : marque, site, boutique et réseaux.",
    casesTitle: "Nos derniers projets, de Dakar à Douala",
    faq: [
      { question: "Les prix sont-ils les mêmes qu’à Dakar ?", answer: "Oui : le XAF et le XOF ont la même valeur, les éditions affichent donc les mêmes montants." },
      { question: "Comment payer depuis le Cameroun ?", answer: "Orange Money, PayPal ou virement. [Moyens de paiement locaux À CONFIRMER]" },
      { question: "Peut-on se rencontrer à Douala ?", answer: "Oui, au carrefour Yoro Joss. Horaires d’ouverture : [À FOURNIR]." },
    ],
  },
  {
    slug: "montreal",
    name: "Montréal",
    country: "Canada",
    currency: "CAD",
    currencyName: "dollars canadiens",
    address: "801 rue de la Commune E, Montréal, QC H2L 0A3",
    shortAddress: "801 rue de la Commune E, Montréal, QC H2L 0A3",
    phone: "+1 438 533 6438",
    dial: "14385336438",
    hasWhatsApp: false,
    photo: "montreal",
    alt: "Montréal et le Saint-Laurent au crépuscule",
    teamPhoto: "travail",
    intro: "Depuis le Vieux-Montréal, nous accompagnons les marques canadiennes et la diaspora qui veulent rayonner des deux côtés de l’Atlantique.",
    english: "We speak English.",
    casesTitle: "Nos derniers projets, de Dakar à Montréal",
    faq: [
      { question: "Travaillez-vous en anglais ?", answer: "Oui, en français et en anglais. Le site existe dans les deux langues." },
      { question: "Comment payer depuis le Canada ?", answer: "Par PayPal ou par virement, en dollars canadiens." },
      { question: "Pouvez-vous lancer une marque au Canada et en Afrique en même temps ?", answer: "Oui, c’est notre force : une même stratégie, adaptée à chaque marché." },
    ],
  },
];

export const findCity = (slug: string) => cities.find((c) => c.slug === slug);
export const defaultCity = cities[0];
