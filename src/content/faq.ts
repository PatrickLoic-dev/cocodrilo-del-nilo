import type { Faq } from "./villes";

export const faqGroups: readonly { title: string; items: readonly Faq[] }[] = [
  {
    title: "L’agence",
    items: [
      {
        question: "Qui est Cocodrilo del Nilo ?",
        answer: "Une agence de marketing digital 360° : branding, sites, e-commerce, applications et marketing, avec des agences à Dakar, Douala et Montréal.",
      },
      {
        question: "Pourquoi le crocodile du Nil ?",
        answer: "Parce qu’il observe, patiente et frappe au moment juste. C’est notre méthode : comprendre votre terrain avant d’agir.",
      },
      { question: "Travaillez-vous avec les petites entreprises ?", answer: "Oui. Les éditions démarrent à 40 000 XOF pour un logo." },
    ],
  },
  {
    title: "Sites & apps",
    items: [
      { question: "Vos sites sont-ils adaptés aux mobiles ?", answer: "Oui, ils sont conçus d’abord pour le mobile." },
      { question: "Développez-vous des applications Android et iOS ?", answer: "Oui, c’est l’édition Fleuve, livrée en 45 jours ouvrés." },
      { question: "Pouvez-vous intégrer un CRM ou une solution de paiement ?", answer: "Oui, selon votre projet et vos outils." },
    ],
  },
  {
    title: "Marketing, SEO & GEO",
    items: [
      {
        question: "Pouvez-vous faire citer ma marque par les moteurs d’IA ?",
        answer: "Nous optimisons vos contenus, votre structure et vos signaux de confiance pour améliorer vos chances d’être cités.",
      },
      {
        question: "Le SEO donne-t-il des résultats immédiats ?",
        answer: "Non, il s’inscrit dans la durée. Les résultats dépendent de votre secteur, de la concurrence et de votre point de départ.",
      },
    ],
  },
  {
    title: "Budget & process",
    items: [
      { question: "Comment se déroule un projet ?", answer: "Brief, maquette, développement, mise en ligne, puis suivi." },
      { question: "Travaillez-vous à distance ?", answer: "Oui, avec des clients en Afrique et à l’international." },
    ],
  },
];
