import type { Metadata } from "next";
import clsx from "clsx";
import { ClosingCta } from "@/components/sections/closing-cta";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/contact-button";
import { FaqSection } from "@/components/ui/faq";
import { Accent, Lead, PageTitle, Section, SectionTitle, Tags } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Méthode · The 360 Way",
  description: "Un accompagnement complet de votre marque sur 3, 6 ou 12 mois : stratégie, identité, contenus et mesure du ROI.",
  alternates: { canonical: "/methode" },
};

const phases = [
  {
    label: "A · Audit, diagnostic et positionnement",
    title: "Observer",
    items: ["Étude de marché et de la concurrence", "Personas et audit de votre présence", "Stratégie omnicanale et objectifs SMART"],
  },
  {
    label: "B · Branding et écosystème digital",
    title: "Se positionner",
    items: ["Identité visuelle et textuelle", "Plateforme de marque et actifs digitaux", "UX/UI et parcours de conversion"],
  },
  {
    label: "C · Réseaux sociaux et contenus",
    title: "Publier",
    items: ["Calendrier éditorial", "Gestion de communauté", "Publicité payante (budget en sus)"],
  },
  {
    label: "D · Mesure, analyse et ROI",
    title: "Frapper juste",
    items: ["Tracking et KPIs", "Reporting mensuel ou par sprint", "Optimisation continue"],
  },
];

const cadence = [
  { network: "TikTok", rate: "1 à 3 vidéos" },
  { network: "Instagram", rate: "3 à 5 posts + 3 à 7 stories" },
  { network: "LinkedIn", rate: "2 à 3 posts" },
  { network: "Facebook", rate: "3 à 5 posts" },
  { network: "X", rate: "3 à 7 publications" },
  { network: "YouTube Shorts", rate: "3 à 5 vidéos" },
  { network: "Snapchat", rate: "5 à 7 stories" },
  { network: "WhatsApp", rate: "1 à 3 publications" },
];

const terms = [
  { months: 3, text: "Pour poser les bases et lancer la machine." },
  { months: 6, text: "Le format recommandé : les résultats se consolident en 60 à 90 jours.", recommended: true },
  { months: 12, text: "Pour installer durablement votre marque sur son territoire." },
];

const audiences = ["Artistes", "Artisans", "E-commerces", "Institutions", "PME", "Startups", "Grandes entreprises"];

const faq = [
  {
    question: "Par quoi commence l’accompagnement ?",
    answer: "Par un audit complet et un mini-diagnostic : objectifs, secteur, canaux, ressources et budget. Une feuille de route sur 3, 6 ou 12 mois suit.",
  },
  { question: "Quand voit-on des résultats ?", answer: "Les résultats business se consolident généralement sur 60 à 90 jours." },
  { question: "Validez-vous les contenus avec nous ?", answer: "Oui, chaque contenu passe par un process de validation avant publication." },
  { question: "La publicité est-elle comprise ?", answer: "Non, le budget publicitaire est facturé séparément." },
];

export default function MethodPage() {
  return (
    <>
      <Section photo="reunion" priority className="min-h-195" inner="gap-7 py-section">
        <PageTitle>
          The 360 Way.
          <br />
          Observer, patienter,
          <br />
          frapper <Accent>au bon moment.</Accent>
        </PageTitle>
        <Lead>
          Un accompagnement complet de votre marque et de vos réseaux sur 3, 6 ou 12 mois : stratégie, identité, contenus et mesure du retour sur
          investissement.
        </Lead>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/brief" arrow>
            Parler de votre projet 360
          </ButtonLink>
          <ButtonLink href="#formules" variant="outline">
            Voir les formules
          </ButtonLink>
        </div>
      </Section>

      <Section inner="gap-9 py-section">
        <SectionTitle>Quatre phases, une même logique</SectionTitle>
        <ol className="grid cols-fill-65 gap-4">
          {phases.map((phase) => (
            <li key={phase.title} className="tone-noir flex min-h-75 flex-col gap-3 rounded-3xl p-7">
              <span className="font-mono text-small text-tone-accent">{phase.label}</span>
              <h3 className="title text-t3">{phase.title}</h3>
              <ul className="mt-1.5 flex list-disc flex-col gap-1.5 pl-4.5 text-body leading-normal text-tone-lead">
                {phase.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="gris" inner="gap-7 py-section">
        <SectionTitle>Une présence régulière</SectionTitle>
        <Lead>Cadence indicative par semaine, ajustée à votre audience et à vos ressources.</Lead>
        <dl className="grid cols-fill-60 gap-x-8 gap-y-6">
          {cadence.map(({ network, rate }) => (
            <div key={network} className="flex flex-col gap-1.5 border-t border-tone-rule pt-4">
              <dt className="title text-[1.5rem] leading-tight">{network}</dt>
              <dd className="font-mono text-small text-tone-accent">{rate}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="formules" inner="gap-7 py-section">
        <SectionTitle>Trois durées d’engagement</SectionTitle>
        <ul className="grid cols-fill-75 gap-4">
          {terms.map((term) => (
            <li key={term.months} className={clsx("flex min-h-55 flex-col gap-3 rounded-3xl p-7", term.recommended ? "tone-vert" : "tone-noir")}>
              <span className="display text-[4rem] leading-none">{term.months}</span>
              <span className="label">mois</span>
              <p className="text-body text-tone-body">{term.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-body text-tone-body">Dès 636 $ CA par mois. La publicité payante est facturée séparément.</p>
      </Section>

      <Section photo="equipe" className="min-h-130" inner="gap-6 py-section">
        <SectionTitle>Pour qui ?</SectionTitle>
        <Tags items={audiences} tone="sombre" />
      </Section>

      <FaqSection items={faq} />

      <ClosingCta title="Prêt à prendre position ?">
        <ButtonLink href="/brief" arrow>
          Parler de votre projet 360
        </ButtonLink>
        <WhatsAppButton />
      </ClosingCta>
    </>
  );
}
