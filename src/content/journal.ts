import type { EditionSlug } from "./editions";
import type { PhotoKey } from "./photos";
import type { Faq } from "./villes";

export const rubrics = ["Design web", "SEO & GEO", "Marketing & réseaux", "Branding", "Infogérance", "Affiliation"] as const;
export type Rubric = (typeof rubrics)[number];

export type ArticleDetail = {
  heading: string;
  published: string;
  updated: string;
  intro: { strong: string; text: string };
  sections: readonly { title: string; body: string }[];
  edition: { slug: EditionSlug; title: string; text: string; cta: string };
  faq: readonly Faq[];
  next: readonly { kicker: string; title: string; slug: string }[];
};

export type Article = {
  slug: string;
  rubric: Rubric;
  /** Libellé court, affiché sur les cartes photo */
  kicker: string;
  date: string;
  minutes: number;
  title: string;
  excerpt?: string;
  photo?: PhotoKey;
  alt?: string;
  /** Sans détail, l'article n'a pas de page et s'affiche « Bientôt » */
  detail?: ArticleDetail;
};

/** À la une : hors de la liste filtrable, comme dans la maquette */
export const featured: Article = {
  slug: "strategie-geo",
  rubric: "SEO & GEO",
  kicker: "Visibilité IA",
  date: "avr. 2026",
  minutes: 6,
  title: "Stratégie GEO : devenir une source citée par les réponses des IA",
  excerpt: "Ce que les moteurs de réponse regardent, et comment structurer vos contenus pour qu’ils vous citent.",
  photo: "travail",
  alt: "Une entrepreneure travaille sur son ordinateur",
};

// Corps à reprendre du site actuel : les crochets restent visibles tant qu'il n'est pas importé
const NEXT_PART = "[Suite de l’article existant.]";

export const articles: readonly Article[] = [
  {
    slug: "creer-developper-marque-afrique",
    rubric: "Branding",
    kicker: "Branding",
    date: "avr. 2026",
    minutes: 7,
    title: "Créer et développer une marque en Afrique : stratégie, visibilité, croissance",
    photo: "equipe",
    alt: "Trois femmes échangent autour d’un ordinateur",
    detail: {
      heading: "Créer et développer une marque en Afrique",
      published: "10 avr. 2026",
      updated: "22 juil.",
      intro: {
        strong: "En Afrique, une marque forte ne se résume pas à un logo.",
        text: "C’est une promesse claire, tenue à chaque point de contact. Ce guide reprend les étapes que nous suivons avec nos clients, du nom au lancement.",
      },
      sections: [
        {
          title: "Pourquoi le branding est un levier de croissance",
          body: "[Corps de l’article existant, repris tel quel et restructuré en intertitres courts, listes et encadrés.]",
        },
        { title: "Le « pourquoi » : fondations et stratégie", body: NEXT_PART },
        { title: "Le naming", body: NEXT_PART },
        { title: "Le « qui » : identité visuelle et storytelling", body: NEXT_PART },
        { title: "Le « comment » : lancement et développement", body: NEXT_PART },
        { title: "Faire vivre la marque", body: NEXT_PART },
        { title: "Choisir son agence", body: NEXT_PART },
        { title: "Conclusion et FAQ", body: NEXT_PART },
      ],
      edition: {
        slug: "oeuf",
        title: "Œuf — logo & identité",
        text: "Trois propositions, deux retouches, livré en 3 jours ouvrés. Dès 40 000 XOF.",
        cta: "Voir l’édition Œuf",
      },
      faq: [
        {
          question: "Combien de temps faut-il pour créer une marque ?",
          answer: "Un logo et une identité de base peuvent être livrés en 3 jours ouvrés ; une plateforme de marque complète prend plus de temps.",
        },
        { question: "Le naming fait-il partie de l’accompagnement ?", answer: "Oui, c’est par exemple ce que nous avons fait pour Gazelle d’Or." },
      ],
      next: [
        { kicker: "Visibilité IA · 6 min", title: "Stratégie GEO : devenir une source citée par les IA", slug: "strategie-geo" },
        { kicker: "Marketing & réseaux · 7 min", title: "Faire de vos réseaux sociaux une source de profit", slug: "reseaux-sociaux-source-profit" },
        { kicker: "Design web · 6 min", title: "Quand faut-il refondre son site web ?", slug: "refondre-site-web" },
      ],
    },
  },
  {
    slug: "reseaux-sociaux-source-profit",
    rubric: "Marketing & réseaux",
    kicker: "Réseaux sociaux",
    date: "avr. 2026",
    minutes: 7,
    title: "Faire de vos réseaux sociaux une source de profit en Afrique",
    photo: "telephone",
    alt: "Une femme sourit, téléphone en main",
  },
  { slug: "influenceurs-affiliation", rubric: "Affiliation", kicker: "Affiliation", date: "avr. 2026", minutes: 6, title: "Influenceurs et affiliation : une méthode marketing rentable" },
  { slug: "infogerance-web", rubric: "Infogérance", kicker: "Infogérance", date: "avr. 2026", minutes: 6, title: "Infogérance web en Afrique : maintenance et choix d’une agence" },
  { slug: "refondre-site-web", rubric: "Design web", kicker: "Design web", date: "août 2025", minutes: 6, title: "Quand faut-il refondre son site web en Afrique ?" },
  { slug: "seo-ou-sea", rubric: "SEO & GEO", kicker: "SEO & GEO", date: "juil. 2025", minutes: 7, title: "SEO ou SEA en Afrique : référencement naturel ou payant ?" },
  { slug: "design-ux-ui", rubric: "Design web", kicker: "Design web", date: "juil. 2025", minutes: 6, title: "Design UX/UI : transformer vos visiteurs en clients" },
  { slug: "experience-utilisateur", rubric: "Design web", kicker: "Design web", date: "juil. 2025", minutes: 4, title: "Créer une expérience utilisateur optimale en Afrique" },
  { slug: "marketing-contenu", rubric: "Marketing & réseaux", kicker: "Marketing & réseaux", date: "oct. 2023", minutes: 7, title: "Marketing de contenu en Afrique : qualité ou quantité ?" },
];

/** Les trois cartes photo de l'accueil */
export const homeArticles: readonly Article[] = [featured, ...articles.slice(0, 2)];

export const findArticle = (slug: string) => [featured, ...articles].find((a) => a.slug === slug);
export const articleHref = (article: Article | undefined) => (article?.detail ? `/journal/${article.slug}` : undefined);
