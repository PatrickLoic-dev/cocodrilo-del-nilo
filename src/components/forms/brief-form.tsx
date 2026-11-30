"use client";

import { useState } from "react";
import { submitBrief } from "@/app/actions";
import { budgetIds, budgetLabel, goalLabel, goals, profileLabel, profiles, recommend } from "@/content/brief";
import { cities } from "@/content/villes";
import { priceLabel } from "@/lib/money";
import { updateVisitor, useVisitor } from "@/lib/visitor";
import { Swap } from "@/components/motion/swap";
import { Button, ButtonLink } from "@/components/ui/button";
import { ChipGroup } from "@/components/ui/chips";
import { WhatsAppButton, WhatsAppTextLink } from "@/components/ui/contact-button";
import { Figure } from "@/components/ui/photo";
import { Stepper } from "@/components/ui/stepper";
import { ContactFields } from "./contact-fields";
import { useStepFocus, useSubmit } from "./use-submit";

const STEPS = ["Vous êtes", "Vous voulez", "Ville", "Budget", "Coordonnées"] as const;
const TITLES = ["Vous êtes…", "Vous voulez…", "Où êtes-vous ?", "Votre budget", "Comment vous joindre ?"] as const;
const LAST = STEPS.length;
const cityOptions = cities.map((c) => ({ id: c.slug, label: `${c.name} · ${c.currency}` }));

/**
 * Votre brief en 5 étapes. Les réponses vivent dans le profil visiteur (déjà remplies
 * depuis l'accueil) ; la recommandation se met à jour à chaque choix.
 */
export function BriefForm() {
  const { city, profile, goal, budget } = useVisitor();
  const [step, setStep] = useState(1);
  const { state, errors, pending, onSubmit } = useSubmit(submitBrief);
  const sent = state.status === "ok";
  const heading = useStepFocus(sent ? LAST + 1 : step);
  const edition = recommend(goal);

  if (sent) {
    const message =
      `Bonjour, je suis ${profileLabel(profile)} à ${city.name} et je veux ${goalLabel(goal)}. ` +
      `Budget : ${budgetLabel(budget, city.currency)}. Brief ${state.reference}.`;
    return (
      <div className="flex max-w-190 flex-col gap-6">
        <h2 ref={heading} tabIndex={-1} className="display text-h1-sm leading-none outline-none">
          <span lang="wo">Jërëjëf</span> — c’est reçu.
        </h2>
        <p className="text-[1.125rem] leading-relaxed text-tone-lead">
          Votre brief est arrivé à l’agence de {city.name}. On vous répond sous [DÉLAI À FOURNIR]. Vous pouvez aussi continuer la conversation tout
          de suite sur WhatsApp, votre brief est déjà prérempli.
        </p>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton text={message} variant="primary" arrow>
            Continuer sur WhatsApp
          </WhatsAppButton>
          <ButtonLink href="/cas/gazelle-dor" variant="outline">
            Lire un cas client
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-start gap-12">
      <form onSubmit={onSubmit} className="flex min-w-0 flex-[2_1_35rem] flex-col gap-9">
        <input type="hidden" name="profile" value={profile} />
        <input type="hidden" name="goal" value={goal} />
        <input type="hidden" name="city" value={city.slug} />
        <input type="hidden" name="budget" value={budget} />

        <Stepper label="Étapes du brief" steps={STEPS} current={step} />

        <Swap id={step} className="flex flex-col gap-6">
          <h2 ref={heading} tabIndex={-1} className="display text-h2 tracking-[-0.02em] outline-none">
            {TITLES[step - 1]}
          </h2>
          {step === 1 && (
            <ChipGroup label="Vous êtes" options={profiles} value={profile} onChange={(id) => updateVisitor({ profile: id })} selected="vert" size="lg" />
          )}
          {step === 2 && (
            <ChipGroup label="Vous voulez" options={goals} value={goal} onChange={(id) => updateVisitor({ goal: id })} selected="vert" size="lg" />
          )}
          {step === 3 && (
            <ChipGroup label="Ville" options={cityOptions} value={city.slug} onChange={(id) => updateVisitor({ city: id })} selected="vert" size="lg" />
          )}
          {step === 4 && (
            <ChipGroup
              label="Budget"
              options={budgetIds.map((id) => ({ id, label: budgetLabel(id, city.currency) }))}
              value={budget}
              onChange={(id) => updateVisitor({ budget: id })}
              selected="vert"
              size="lg"
            />
          )}
          {/* Toujours monté : revenir en arrière ne perd pas la saisie */}
          <div hidden={step !== LAST} className="flex flex-col gap-6 [[hidden]]:hidden">
            <ContactFields prefix="brief" errors={errors} />
          </div>
        </Swap>

        {/* Clés distinctes : sinon React réutilise le bouton et le clic « Continuer » enverrait le formulaire */}
        <div className="flex flex-wrap justify-between gap-3 pt-2">
          {step > 1 ? (
            <Button key="back" variant="outline" className="border-ardoise!" onClick={() => setStep(step - 1)}>
              ← Retour
            </Button>
          ) : (
            <span />
          )}
          {step < LAST ? (
            <Button key="next" arrow onClick={() => setStep(step + 1)}>
              Continuer
            </Button>
          ) : (
            <Button key="submit" type="submit" arrow={!pending} disabled={pending}>
              {pending ? "Envoi…" : "Envoyer mon brief"}
            </Button>
          )}
        </div>
      </form>

      <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-3.5">
        <aside aria-label="Recommandation" aria-live="polite" className="tone-vert rounded-3xl p-7">
          <Swap id={edition.slug} className="flex flex-col gap-3">
            <span className="label">Pour vous · édition {edition.code}</span>
            <span className="display text-t1">{edition.name}</span>
            <p className="text-copy leading-normal">{edition.short}</p>
            <span className="flex flex-wrap justify-between gap-3 border-t border-tone-line pt-3 font-mono text-body">
              <span>{priceLabel(edition.price, city.currency)}</span>
              <span>{edition.delay}</span>
            </span>
            <p className="pt-2 text-small leading-normal">
              Vous êtes {profileLabel(profile)} à {city.name} et vous voulez {goalLabel(goal)}.
            </p>
          </Swap>
        </aside>
        <Figure photo="reunion" alt="Réunion d’équipe autour d’une table" sizes="(min-width: 64rem) 420px, 100vw" className="aspect-4/3 rounded-3xl" />
        <p className="text-small text-tone-body">
          Vous préférez parler ? <WhatsAppTextLink>Écrivez-nous sur WhatsApp</WhatsAppTextLink>.
        </p>
      </div>
    </div>
  );
}
