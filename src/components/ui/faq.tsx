import type { Faq } from "@/content/villes";
import { Lead, Section, SectionTitle } from "./section";

/** Questions en <details> natifs : accessibles au clavier, zéro JavaScript. */
export function FaqList({ items, openFirst = true }: { items: readonly Faq[]; openFirst?: boolean }) {
  return (
    <div className="flex flex-col border-b border-tone-rule">
      {items.map((item, i) => (
        <details key={item.question} open={openFirst && i === 0} className="group border-t border-tone-rule py-5">
          <summary className="title flex list-none justify-between gap-6 text-t6 transition-colors duration-(--d-micro) hover:text-tone-accent [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden="true" className="font-mono text-[1.25rem] font-normal text-tone-accent">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="mt-3.5 max-w-190 text-copy text-tone-body">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Titre en colonne étroite, questions en colonne large ; empilés sur mobile */
export function FaqSplit({ children, items, openFirst }: { children: React.ReactNode; items: readonly Faq[]; openFirst?: boolean }) {
  return (
    <div className="flex flex-wrap items-start gap-12">
      <div className="flex min-w-0 flex-[1_1_22.5rem] flex-col gap-3">{children}</div>
      <div className="min-w-0 flex-[2_1_35rem]">
        <FaqList items={items} openFirst={openFirst} />
      </div>
    </div>
  );
}

export function FaqSection({
  title = "Questions fréquentes",
  lead,
  items,
  tone = "blanc",
}: {
  title?: string;
  lead?: string;
  items: readonly Faq[];
  tone?: "blanc" | "gris";
}) {
  return (
    <Section tone={tone}>
      <FaqSplit items={items}>
        <SectionTitle>{title}</SectionTitle>
        {lead && <Lead>{lead}</Lead>}
      </FaqSplit>
    </Section>
  );
}
