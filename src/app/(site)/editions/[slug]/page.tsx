import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { editions, findEdition } from "@/content/editions";
import { orderHref } from "@/lib/order";
import { Counter } from "@/components/motion/counter";
import { ClosingCta } from "@/components/sections/closing-cta";
import { TierPicker } from "@/components/sections/tier-picker";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/contact-button";
import { FaqSection } from "@/components/ui/faq";
import { Lead, PageTitle, RuleColumns, Section, SectionTitle, Tags, TextLink } from "@/components/ui/section";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => editions.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const edition = findEdition((await params).slug);
  if (!edition) return {};
  return {
    title: `${edition.name} — ${edition.what}`,
    description: edition.intro,
    alternates: { canonical: `/editions/${edition.slug}` },
  };
}

export default async function EditionPage({ params }: Props) {
  const edition = findEdition((await params).slug);
  if (!edition) notFound();

  return (
    <>
      <Section tone="noir">
        <Breadcrumb items={[{ label: "Éditions", href: "/editions" }, { label: `${edition.code} · ${edition.name}` }]} />
        <TierPicker key={edition.slug} edition={edition}>
          <PageTitle>{edition.name}.</PageTitle>
          <Lead>{edition.intro}</Lead>
        </TierPicker>
      </Section>

      <Section inner="gap-8 py-section">
        <SectionTitle>Ce qui est compris</SectionTitle>
        <ul className="grid cols-fill-75 gap-x-8">
          {edition.included.map((item) => (
            <li key={item} className="flex gap-3 border-t border-tone-rule py-4 text-copy">
              <span aria-hidden="true" className="font-bold text-tone-accent">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3.5">
          <h3 className="title text-t6">Options sur devis</h3>
          <Tags items={edition.options} />
        </div>
      </Section>

      <Section tone="noir" inner="gap-8 py-section">
        <SectionTitle>Comment ça se passe</SectionTitle>
        <RuleColumns items={edition.steps} numbered />
      </Section>

      <Section photo={edition.proof.photo} className="min-h-160" inner="gap-6 py-section">
        <SectionTitle>{edition.proof.title}</SectionTitle>
        <Lead>{edition.proof.text}</Lead>
        <div className="flex flex-wrap items-baseline gap-4">
          <span className="display text-[3.5rem] leading-none">
            <Counter value={edition.proof.value} />
          </span>
          <span className="text-body text-tone-lead">{edition.proof.label}</span>
        </div>
        <TextLink href={edition.proof.href} className="self-start">
          Voir le projet →
        </TextLink>
      </Section>

      <FaqSection items={edition.faq} />

      <ClosingCta title={edition.closing}>
        <ButtonLink href={orderHref(edition, edition.tiers[0])} arrow>
          Commander
        </ButtonLink>
        <WhatsAppButton text={`Bonjour, l’édition ${edition.name} m’intéresse.`} />
      </ClosingCta>
    </>
  );
}
