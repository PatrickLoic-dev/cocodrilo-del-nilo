"use client";

import { useId, useState, type ReactNode } from "react";
import type { Edition, Tier } from "@/content/editions";
import { dualPriceLabel } from "@/lib/money";
import { orderHref } from "@/lib/order";
import { Swap } from "@/components/motion/swap";
import { ButtonLink } from "@/components/ui/button";
import { RadioCard } from "@/components/ui/radio-card";

const tierPrice = (tier: Tier) => (typeof tier.price === "string" ? tier.price : dualPriceLabel(tier.price));

/** Héros d'une fiche : le palier coché met à jour le prix, le délai et le lien « Commander ». */
export function TierPicker({ edition, children }: { edition: Edition; children: ReactNode }) {
  const name = useId();
  const [tierId, setTierId] = useState(edition.tiers[0].id);
  const tier = edition.tiers.find((t) => t.id === tierId) ?? edition.tiers[0];

  return (
    <>
      <div className="flex flex-wrap items-start gap-12">
        <div className="flex min-w-0 flex-[2_1_35rem] flex-col gap-6">{children}</div>
        <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-3">
          <span className="label">Palier choisi</span>
          <Swap id={tier.id} className="flex flex-col gap-3">
            <span className="display text-t2">{tier.name}</span>
            <span className="font-mono text-[1.125rem] text-tone-accent">{tierPrice(tier)}</span>
            <span className="text-body text-tone-body">
              {tier.scope} · {tier.delay}
            </span>
          </Swap>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={orderHref(edition, tier)} arrow>
              Commander
            </ButtonLink>
            <ButtonLink href="/brief" variant="outline">
              Demander un devis
            </ButtonLink>
          </div>
        </div>
      </div>

      <fieldset className="flex min-w-0 flex-col">
        <legend className="label mb-3.5">Choisissez votre palier</legend>
        <div className="grid cols-fill-60 gap-3">
          {edition.tiers.map((t) => (
            <RadioCard key={t.id} name={name} value={t.id} title={t.name} checked={t.id === tierId} onChange={() => setTierId(t.id)}>
              <span className="font-mono text-body font-medium text-tone-accent">{tierPrice(t)}</span>
              <span className="text-small text-tone-body">
                {t.scope} · {t.delay}
              </span>
            </RadioCard>
          ))}
        </div>
      </fieldset>
    </>
  );
}
