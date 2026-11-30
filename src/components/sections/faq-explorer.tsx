"use client";

import { useState } from "react";
import { faqGroups } from "@/content/faq";
import { Swap } from "@/components/motion/swap";
import { ChipGroup } from "@/components/ui/chips";
import { WhatsAppTextLink } from "@/components/ui/contact-button";
import { FaqSplit } from "@/components/ui/faq";
import { PageTitle, Section, SectionTitle } from "@/components/ui/section";

const ALL = "Tout";
const filters = [ALL, ...faqGroups.map((g) => g.title)].map((id) => ({ id, label: id }));

/** Sans accents ni majuscules : « delai » trouve « délai » */
const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Recherche plein texte et thèmes, combinables. */
export function FaqExplorer() {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState(ALL);

  const words = normalize(query).split(/\s+/).filter(Boolean);
  const groups = faqGroups
    .filter((group) => theme === ALL || group.title === theme)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const text = normalize(`${item.question} ${item.answer}`);
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.items.length > 0);
  const count = groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <>
      <Section photo="travail" priority className="min-h-160" inner="gap-7 py-section">
        <PageTitle>Questions fréquentes.</PageTitle>
        <search className="flex max-w-160 flex-col gap-2">
          <label htmlFor="faq-recherche" className="text-body">
            Rechercher une question
          </label>
          <input
            id="faq-recherche"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ex. : délais, paiement, SEO…"
            className="min-h-13.5 w-full rounded-full border border-ligne bg-graphite px-5.5 py-4 text-[1.0625rem] text-blanc transition-colors duration-(--d-ui) placeholder:text-gris hover:border-gris focus-visible:border-vert"
          />
        </search>
        <ChipGroup label="Thèmes" options={filters} value={theme} onChange={setTheme} selected="vert" size="sm" />
      </Section>

      <Section>
        <p role="status" className="sr-only">
          {count} {count > 1 ? "questions affichées" : "question affichée"}
        </p>
        <Swap id={theme} className="flex flex-col gap-18">
          {groups.map((group) => (
            <FaqSplit key={group.title} items={group.items} openFirst={group.title === faqGroups[0]?.title}>
              <SectionTitle className="max-w-105!">{group.title}</SectionTitle>
            </FaqSplit>
          ))}
          {count === 0 && (
            <p className="text-lead text-tone-lead">
              Aucune question ne correspond. <WhatsAppTextLink>Posez-nous la vôtre sur WhatsApp</WhatsAppTextLink>.
            </p>
          )}
        </Swap>
      </Section>
    </>
  );
}
