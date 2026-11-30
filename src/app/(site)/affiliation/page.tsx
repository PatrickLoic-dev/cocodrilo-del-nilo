import type { Metadata } from "next";
import clsx from "clsx";
import { ClosingCta } from "@/components/sections/closing-cta";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/contact-button";
import { FaqSection } from "@/components/ui/faq";
import { Figure } from "@/components/ui/photo";
import { Accent, Lead, PageTitle, RuleColumns, Section, SectionTitle } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Affiliation",
  description: "Programme d’affiliation gratuit : partagez votre lien et touchez jusqu’à 30 % de commission sur chaque service vendu.",
  alternates: { canonical: "/affiliation" },
};

const gestures = [
  { title: "Inscrivez-vous", text: "Gratuit, sans investissement ni stock." },
  { title: "Partagez votre lien", text: "Sur vos réseaux, vos contenus, votre carnet d’adresses." },
  { title: "Encaissez", text: "Paiement confirmé sous 7 jours ouvrables." },
];

const levels = [
  { sales: "dès la 1re vente", name: "Novice", rate: "10 %" },
  { sales: "2 à 3 ventes", name: "Amateur", rate: "15–20 %" },
  { sales: "4 à 5 ventes", name: "Professionnel", rate: "25 %" },
  { sales: "6 ventes et plus", name: "Expert", rate: "30 %", top: true },
];

const audiences = [
  { title: "Vous savez convaincre", text: "Commerciaux, consultants, apporteurs d’affaires : chaque contact peut devenir une commission." },
  { title: "Vous avez une audience", text: "Créateurs et influenceurs : monétisez votre communauté en recommandant des services utiles." },
];

const faq = [
  { question: "L’inscription est-elle payante ?", answer: "Non, elle est gratuite." },
  { question: "Comment suis-je payé ?", answer: "La commission est confirmée sous 7 jours ouvrables après la vente." },
  {
    question: "Comment passer au palier supérieur ?",
    answer: "Votre badge évolue automatiquement avec le nombre de ventes : Novice, Amateur, Professionnel, Expert.",
  },
  { question: "Où suivre mes ventes ?", answer: "Dans votre tableau de bord d’affilié." },
];

// Aucun formulaire d'inscription n'est maquetté : la demande part sur WhatsApp, déjà rédigée
function JoinButton() {
  return (
    <WhatsAppButton variant="primary" arrow text="Bonjour, je souhaite devenir affilié·e Cocodrilo del Nilo.">
      Devenir affilié
    </WhatsAppButton>
  );
}

export default function AffiliationPage() {
  return (
    <>
      <Section tone="noir">
        <div className="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[2_1_37.5rem] flex-col gap-7">
            <PageTitle size="md">
              Recommandez-nous.
              <br />
              Gagnez jusqu’à <Accent>30 %.</Accent>
            </PageTitle>
            <Lead>
              Un programme d’affiliation gratuit : vous partagez votre lien, vos contacts deviennent clients, vous touchez une commission sur chaque
              service vendu.
            </Lead>
            <div className="flex flex-wrap items-center gap-3">
              <JoinButton />
              <ButtonLink href="#fonctionnement" variant="outline">
                Comment ça marche
              </ButtonLink>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_20rem]">
            <Figure
              photo="telephone"
              alt="Une femme sourit, téléphone en main"
              sizes="(min-width: 64rem) 400px, 100vw"
              className="aspect-4/5 rounded-[1.75rem]"
            />
          </div>
        </div>
      </Section>

      <Section id="fonctionnement" inner="gap-8 py-section">
        <SectionTitle>En trois gestes</SectionTitle>
        <RuleColumns items={gestures} numbered />
      </Section>

      <Section tone="noir" inner="gap-8 py-section">
        <SectionTitle>Votre commission grandit avec vous</SectionTitle>
        <ol className="grid cols-fill-65 gap-4">
          {levels.map((level) => (
            <li key={level.name} className={clsx("flex min-h-55 flex-col gap-3 rounded-3xl p-7", level.top ? "tone-vert" : "tone-noir")}>
              <span className="label">{level.sales}</span>
              <h3 className="title text-t4">{level.name}</h3>
              <span className="display text-[3.5rem] leading-none whitespace-nowrap text-tone-accent">{level.rate}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="gris" inner="gap-7 py-section">
        <SectionTitle>Pour qui ?</SectionTitle>
        <ul className="grid cols-fill-105 gap-4">
          {audiences.map((audience) => (
            <li key={audience.title} className="tone-blanc flex flex-col gap-3 rounded-3xl border border-filet p-7">
              <h3 className="title text-[1.875rem] leading-[1.15]">{audience.title}</h3>
              <p className="text-body text-tone-body">{audience.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <FaqSection items={faq} />

      <ClosingCta title="Prêt à croquer votre part ?">
        <JoinButton />
      </ClosingCta>
    </>
  );
}
