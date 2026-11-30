import type { Metadata } from "next";
import Link from "next/link";
import { gazelle } from "@/content/cas";
import { CrocLine } from "@/components/motion/croc-line";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Accent, Lead, PageTitle, RuleColumns, Section, SectionTitle, Stats, Tags } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Gazelle d'Or : de l’atelier à la première page",
  description: "Comment une bijouterie artisanale de Dakar est devenue la référence de son secteur en ligne, en un an.",
  alternates: { canonical: "/cas/gazelle-dor" },
};

export default function GazelleStoryPage() {
  return (
    <>
      <Section photo="bijoux" priority className="min-h-205" inner="gap-7 py-section">
        <CrocLine className="absolute top-8 right-gutter w-[min(26rem,60vw)] text-blanc max-md:hidden" />
        <Breadcrumb items={[{ label: "Cas clients", href: "/cas" }, { label: "Gazelle d'Or" }]} />
        <PageTitle>
          Gazelle d'Or :
          <br />
          de l’atelier à la <Accent>première page.</Accent>
        </PageTitle>
        <Lead>Comment une bijouterie artisanale de Dakar est devenue la référence de son secteur en ligne, en un an.</Lead>
        <Tags items={gazelle.services} tone="sombre" />
        <p className="text-body text-tone-body">Visuels réels du projet : [À FOURNIR].</p>
      </Section>

      <Section inner="gap-9 py-section">
        <SectionTitle>Trois mouvements</SectionTitle>
        <RuleColumns items={gazelle.moves} numbered titleClass="text-t4" />
      </Section>

      <Section tone="noir" inner="gap-8 py-section">
        <SectionTitle>Les résultats</SectionTitle>
        <Stats items={gazelle.results} size="sm" columns="narrow" />
        <p className="text-body text-tone-body">Données issues des outils analytiques du projet · 1ᵉʳ septembre 2025 → 31 août 2026</p>
      </Section>

      <Section tone="gris">
        <div className="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[1_1_30rem] flex-col gap-3">
            <SectionTitle>Premier sur ce que cherchent ses clients</SectionTitle>
            <Lead>
              Dès le lancement, la marque se classe en tête de Google au Sénégal sur ces requêtes — et elle est désormais citée par les moteurs d’IA.
            </Lead>
          </div>
          <div className="min-w-0 flex-[1_1_30rem]">
            <Tags items={gazelle.queries} />
          </div>
        </div>
      </Section>

      <Section tone="noir" aria-label="Témoignage" inner="gap-5 py-section">
        <blockquote lang="wo" className="display text-quote text-vert italic">
          « Loolu yéeme na ! »
        </blockquote>
        <p className="text-body text-tone-body">« C’est vraiment exceptionnel ! » — le propriétaire de Gazelle d’Or</p>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex min-w-0 flex-col items-start gap-3">
            <SectionTitle className="max-w-155!">Un projet comparable ?</SectionTitle>
            <ButtonLink href="/brief" variant="solid" arrow>
              Votre brief
            </ButtonLink>
          </div>
          {/* Le récit « Réseau football » n'est pas encore écrit : on renvoie à la liste des cas */}
          <Link
            href="/cas"
            className="flex min-w-70 flex-col gap-2 border-t border-tone-rule pt-4 text-tone-title no-underline transition-colors duration-(--d-ui) hover:text-tone-accent"
          >
            <span className="label">Récit suivant · bientôt</span>
            <span className="display text-[2rem] leading-tight">Réseau football →</span>
          </Link>
        </div>
      </Section>
    </>
  );
}
