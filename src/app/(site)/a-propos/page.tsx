import type { Metadata } from "next";
import Image from "next/image";
import { photos } from "@/content/photos";
import { ClosingCta } from "@/components/sections/closing-cta";
import { ButtonLink } from "@/components/ui/button";
import { Accent, Lead, PageTitle, Placeholder, Section, SectionTitle, Stats, Tags } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "À propos",
  description: "Le crocodile ne laisse rien au hasard : une équipe entre Dakar, Douala et Montréal.",
  alternates: { canonical: "/a-propos" },
};

const figures = [
  { value: "30+", label: "entreprises accompagnées" },
  { value: "45+", label: "projets digitaux livrés" },
  { value: "3", label: "pays : Sénégal, Cameroun, Canada" },
  { value: "360°", label: "de la marque au retour sur investissement" },
];

const tools = [
  "Figma",
  "Photoshop",
  "Illustrator",
  "After Effects",
  "Premiere Pro",
  "HTML · CSS · JavaScript",
  "iOS & Android",
  "SEO & GEO",
  "Analytics",
];

const TEAM = 4;

export default function AboutPage() {
  return (
    <>
      <section data-tone="noir" aria-label="À propos" className="tone-noir relative overflow-hidden">
        <div className="wrap relative z-2 flex flex-col gap-10 pt-section-sm">
          <PageTitle>
            Le crocodile ne laisse rien <Accent>au hasard.</Accent>
          </PageTitle>
          <Lead>
            Il observe son environnement, avance avec patience, puis frappe avec précision au moment opportun. C’est exactement ainsi que nous
            travaillons pour les marques ambitieuses, en Afrique et à l’international.
          </Lead>
        </div>
        <Image src={photos.crocodile} alt="Crocodile du Nil, à l'affût" priority sizes="100vw" className="relative z-1 -mt-6 block h-auto w-full" />
      </section>

      <Section aria-label="Chiffres clés">
        <Stats items={figures} size="md" highlight={figures.length - 1} />
      </Section>

      <Section photo="equipe" className="min-h-140" inner="gap-4 py-section">
        <SectionTitle>Une équipe entre trois rives</SectionTitle>
        <Lead>Designers, développeurs et stratèges à Dakar, Douala et Montréal.</Lead>
      </Section>

      <Section tone="gris" inner="gap-8 py-section">
        <SectionTitle>L’équipe</SectionTitle>
        <p className="text-body text-tone-body">Portraits de l’équipe : [À FOURNIR].</p>
        <ul className="grid cols-fill-60 gap-6">
          {Array.from({ length: TEAM }, (_, i) => (
            <li key={i} className="flex flex-col gap-3">
              <Placeholder className="aspect-4/5 rounded-[1.25rem]">Portrait [À FOURNIR]</Placeholder>
              <h3 className="title text-t6">[Nom]</h3>
              <p className="text-body text-tone-body">[Rôle]</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="noir">
        <div className="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[1_1_23.75rem] flex-col gap-3">
            <SectionTitle>Nos outils</SectionTitle>
            <Lead>Ce que nous utilisons au quotidien pour concevoir, développer et mesurer.</Lead>
          </div>
          <div className="min-w-0 flex-[2_1_35rem]">
            <Tags items={tools} tone="sombre" />
          </div>
        </div>
      </Section>

      <ClosingCta title="Prêt à prendre position ?">
        <ButtonLink href="/brief" arrow>
          Votre brief
        </ButtonLink>
        <ButtonLink href="/cas" variant="outline">
          Nos cas clients
        </ButtonLink>
      </ClosingCta>
    </>
  );
}
