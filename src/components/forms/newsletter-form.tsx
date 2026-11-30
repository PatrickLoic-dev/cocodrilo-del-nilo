"use client";

import { subscribeNewsletter } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { useSubmit } from "./use-submit";

export function NewsletterForm() {
  const { state, errors, pending, onSubmit } = useSubmit(subscribeNewsletter);

  if (state.status === "ok") {
    return (
      <p role="status" className="text-lead text-vert">
        <span lang="wo">Jërëjëf</span> ! Votre inscription est enregistrée.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap items-start gap-2.5">
      <TextField
        id="newsletter-email"
        name="email"
        type="email"
        label="Votre e-mail"
        placeholder="vous@exemple.com"
        autoComplete="email"
        error={errors.email}
        pill
        className="min-w-65"
      />
      {/* Aligné sur le champ, sous la hauteur du libellé */}
      <Button type="submit" size="lg" disabled={pending} className="sm:mt-8">
        {pending ? "Envoi…" : "S’abonner"}
      </Button>
    </form>
  );
}
