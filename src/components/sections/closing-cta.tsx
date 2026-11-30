import type { ReactNode } from "react";
import { Section, SectionHead } from "@/components/ui/section";

/** Clôture de page : une phrase, une ou deux actions. */
export function ClosingCta({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Section tone="noir">
      <SectionHead title={title} className="max-w-190!" aside={<div className="flex flex-wrap items-center gap-3">{children}</div>} />
    </Section>
  );
}
