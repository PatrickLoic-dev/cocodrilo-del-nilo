"use client";

import { useEffect, useRef, useState } from "react";
import { submitOrder } from "@/app/actions";
import type { Edition, Tier } from "@/content/editions";
import { formatAmount } from "@/lib/money";
import { billableCities, quote } from "@/lib/order";
import { methodsFor, type PaymentId } from "@/lib/payments";
import { updateVisitor, useVisitor } from "@/lib/visitor";
import { Swap } from "@/components/motion/swap";
import { Button, ButtonLink } from "@/components/ui/button";
import { ChipGroup } from "@/components/ui/chips";
import { WhatsAppButton } from "@/components/ui/contact-button";
import { RadioCard } from "@/components/ui/radio-card";
import { Stepper } from "@/components/ui/stepper";
import { ContactFields } from "./contact-fields";
import { useStepFocus, useSubmit } from "./use-submit";

const STEPS = ["Coordonnées", "Paiement", "Confirmation"] as const;
const CONTACT_FIELDS = ["name", "company", "phone", "email", "message"];

const nextSteps = [
  "Reçu envoyé par e-mail",
  "Atelier de brief (45 min, visio ou à l’agence)",
  "Première maquette sous 5 jours ouvrés [À CONFIRMER]",
];

/**
 * Commande en 3 temps. Les moyens de paiement suivent la devise ; les montants
 * affichés sont recalculés par le serveur à l'envoi.
 */
export function OrderForm({ edition, tier }: { edition: Edition; tier: Tier }) {
  const visitor = useVisitor();
  const available = billableCities(tier);
  const city = available.find((c) => c.slug === visitor.city.slug) ?? available[0]!;
  const amounts = quote(tier, city)!;
  const methods = methodsFor(city.currency);

  const [step, setStep] = useState(1);
  const [chosen, setChosen] = useState<PaymentId>("wave");
  // Wave n'existe qu'en XOF : en changeant de devise, on retombe sur le premier moyen disponible
  const method = methods.find((m) => m.id === chosen) ?? methods[0]!;

  const contact = useRef<HTMLDivElement>(null);
  const { state, errors, pending, onSubmit } = useSubmit(submitOrder);
  const confirmed = state.status === "ok";
  const current = confirmed ? STEPS.length : step;
  const heading = useStepFocus(current);

  // Une coordonnée refusée par le serveur ramène à l'étape où la corriger
  useEffect(() => {
    if (state.status === "error" && CONTACT_FIELDS.some((field) => state.errors[field])) setStep(1);
  }, [state]);

  const toPayment = () => {
    const controls = contact.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea") ?? [];
    for (const control of controls) if (!control.reportValidity()) return;
    setStep(2);
  };

  const amount = (value: number) => formatAmount(value, city.currency);
  const deposit = amounts.deposit === null ? null : amount(amounts.deposit);

  return (
    <div className="flex flex-col gap-9">
      <Stepper label="Étapes de la commande" steps={STEPS} current={current} />

      {confirmed ? (
        <div className="flex max-w-190 flex-col gap-6">
          <h2 ref={heading} tabIndex={-1} className="display text-h1-sm leading-none outline-none">
            <span lang="wo">Jërëjëf</span> — commande confirmée.
          </h2>
          <p className="text-[1.125rem] leading-relaxed text-tone-lead">
            Commande n° {state.reference} · {edition.name} {tier.name}. Votre chef de projet vous écrit sur WhatsApp sous [DÉLAI À FOURNIR] pour
            planifier l’atelier de brief.
          </p>
          <ol className="border-b border-ligne">
            {nextSteps.map((text, i) => (
              <li key={text} className="flex gap-4 border-t border-ligne py-4">
                <span className="font-mono text-vert">{String(i + 1).padStart(2, "0")}</span>
                {text}
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3" data-print="hide">
            <WhatsAppButton variant="primary" arrow text={`Bonjour, je viens de passer la commande ${state.reference} (${edition.name} ${tier.name}).`}>
              Ouvrir WhatsApp
            </WhatsAppButton>
            <Button variant="outline" onClick={() => window.print()}>
              Télécharger le reçu
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-start gap-12">
          <form
            onSubmit={(event) => {
              // Entrée dans un champ de l'étape 1 : on avance, on ne paie pas
              if (step === 1) {
                event.preventDefault();
                toPayment();
                return;
              }
              onSubmit(event);
            }}
            className="flex min-w-0 flex-[2_1_35rem] flex-col gap-8"
          >
            <input type="hidden" name="edition" value={edition.slug} />
            <input type="hidden" name="tier" value={tier.id} />
            <input type="hidden" name="city" value={city.slug} />

            <Swap id={step} className="flex flex-col gap-6">
              <h2 ref={heading} tabIndex={-1} className="display text-h2 tracking-[-0.02em] outline-none">
                {step === 1 ? "Vos coordonnées" : "Paiement"}
              </h2>

              <div ref={contact} hidden={step !== 1} className="flex flex-col gap-6 [[hidden]]:hidden">
                <ContactFields prefix="commande" errors={errors} order />
              </div>

              {step === 2 && (
                <>
                  <p className="max-w-155 text-[1.0625rem] leading-relaxed text-tone-lead">
                    {deposit
                      ? "Un acompte de 50 % lance le projet ; le solde est réglé à la livraison. [MODALITÉS À CONFIRMER]"
                      : "Abonnement réglé chaque mois. [MODALITÉS À CONFIRMER]"}
                  </p>
                  <fieldset className="min-w-0">
                    <legend className="sr-only">Moyen de paiement</legend>
                    <div className="grid cols-fill-60 gap-3">
                      {methods.map((m) => (
                        <RadioCard
                          key={m.id}
                          name="payment"
                          value={m.id}
                          title={m.label}
                          checked={m.id === method.id}
                          onChange={() => setChosen(m.id)}
                        >
                          <span className="text-small text-tone-body">{m.hint}</span>
                        </RadioCard>
                      ))}
                    </div>
                  </fieldset>
                  <p className="text-small text-tone-body">
                    Après validation, vous êtes redirigé vers la page sécurisée de {method.label}. Aucune donnée bancaire n’est stockée par l’agence.
                  </p>
                </>
              )}
            </Swap>

            {(errors.form ?? errors.payment) && (
              <p role="alert" className="text-body text-rose">
                {errors.form ?? errors.payment}
              </p>
            )}

            <div className="flex flex-wrap justify-between gap-3 pt-2">
              {step === 1 ? (
                <ButtonLink key="edit" href={`/editions/${edition.slug}`} variant="outline" className="border-ardoise!">
                  ← Modifier l’édition
                </ButtonLink>
              ) : (
                <Button key="back" variant="outline" className="border-ardoise!" onClick={() => setStep(1)}>
                  ← Retour
                </Button>
              )}
              {step === 1 ? (
                <Button key="next" arrow onClick={toPayment}>
                  Continuer vers le paiement
                </Button>
              ) : (
                <Button key="pay" type="submit" arrow={!pending} disabled={pending}>
                  {pending ? "Paiement en cours…" : deposit ? `Payer l’acompte · ${deposit}` : "Valider la commande"}
                </Button>
              )}
            </div>
          </form>

          <aside aria-label="Récapitulatif" className="tone-graphite flex min-w-0 flex-[1_1_20rem] flex-col gap-3.5 rounded-3xl border border-ligne p-7">
            <span className="label">Votre commande</span>
            <span className="display text-t2">{edition.name}</span>
            <span className="text-body text-tone-lead">
              {edition.code} · palier {tier.name} · {tier.scope} · {tier.delay}
            </span>
            <dl aria-live="polite" className="flex flex-col gap-3.5 border-t border-ligne pt-3.5 text-body">
              <div className="flex justify-between gap-3">
                <dt>Total</dt>
                <dd className="font-mono">
                  {amount(amounts.total)}
                  {amounts.monthly && " / mois"}
                </dd>
              </div>
              <div className="flex justify-between gap-3 text-vert">
                <dt>{deposit ? "Acompte (50 %)" : "Acompte"}</dt>
                <dd className="font-mono">{deposit ?? "[À CONFIRMER]"}</dd>
              </div>
            </dl>
            <ChipGroup
              label="Devise"
              options={available.map((c) => ({ id: c.slug, label: c.currency }))}
              value={city.slug}
              onChange={(slug) => updateVisitor({ city: slug })}
              surface="voile"
              size="xs"
            />
            {edition.note && <p className="text-crumb text-tone-body">{edition.note}</p>}
          </aside>
        </div>
      )}
    </div>
  );
}
