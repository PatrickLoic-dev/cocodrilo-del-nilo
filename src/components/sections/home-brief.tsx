"use client";

import Link from "next/link";
import { goals, profiles, recommend } from "@/content/brief";
import { priceLabel } from "@/lib/money";
import { updateVisitor, useVisitor } from "@/lib/visitor";
import { Swap } from "@/components/motion/swap";
import { ButtonLink } from "@/components/ui/button";
import { ChipGroup } from "@/components/ui/chips";
import { Section, SectionTitle } from "@/components/ui/section";

/** Deux réponses recomposent l'accueil : la recommandation ici, la carte verte dans les éditions. */
export function HomeBrief() {
  const { city, profile, goal } = useVisitor();
  const edition = recommend(goal);

  return (
    <Section id="brief" aria-labelledby="brief-titre" tone="noir" inner="py-section-lg">
      <div className="flex flex-wrap gap-12">
        <div className="flex min-w-0 flex-[999_1_35rem] flex-col gap-8">
          <SectionTitle id="brief-titre">Dites-nous qui vous êtes. On vous dit par où commencer.</SectionTitle>
          <div className="flex flex-col gap-3">
            <span aria-hidden="true" className="label tracking-[0.08em]">
              Je suis
            </span>
            <ChipGroup label="Je suis" options={profiles} value={profile} onChange={(id) => updateVisitor({ profile: id })} />
          </div>
          <div className="flex flex-col gap-3">
            <span aria-hidden="true" className="label tracking-[0.08em]">
              Je veux
            </span>
            <ChipGroup label="Je veux" options={goals} value={goal} onChange={(id) => updateVisitor({ goal: id })} selected="vert" />
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_21.25rem] flex-col items-start gap-3.5">
          <aside aria-label="Édition recommandée" aria-live="polite" className="tone-vert w-full rounded-3xl p-7">
            <Swap id={edition.slug} className="flex flex-col gap-3">
              <span className="label tracking-[0.08em]">
                Édition {edition.code} · {edition.delay}
              </span>
              <span className="display text-t1">{edition.name}</span>
              <p className="text-[1.0625rem] leading-normal">{edition.pitch}</p>
              <span className="border-t border-tone-line pt-3 font-mono text-copy font-medium">{priceLabel(edition.price, city.currency)}</span>
              <ButtonLink href="/brief" variant="solid" arrow className="mt-2 min-h-12! text-body! text-blanc!">
                Continuer mon brief
              </ButtonLink>
            </Swap>
          </aside>
          <Link href="#editions" className="text-body text-tone-accent underline hover:text-tone-title">
            Voir toutes les éditions
          </Link>
        </div>
      </div>
    </Section>
  );
}
