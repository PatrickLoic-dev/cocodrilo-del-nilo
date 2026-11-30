"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { idle, type FormState } from "@/lib/forms";

type Action = (prev: FormState, data: FormData) => Promise<FormState>;

/**
 * Envoi vers une Server Action. Passe par onSubmit plutôt que par `action` :
 * React 19 viderait les champs après une erreur de validation.
 */
export function useSubmit(action: Action) {
  const [state, dispatch, pending] = useActionState(action, idle);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  };

  const errors: Record<string, string> = state.status === "error" ? state.errors : {};
  return { state, errors, pending, onSubmit };
}

/** Place le focus sur le titre de la nouvelle étape, sauf au premier affichage. */
export function useStepFocus(step: number) {
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(step);

  useEffect(() => {
    if (previous.current === step) return;
    previous.current = step;
    heading.current?.focus({ preventScroll: true });
    // Sur mobile, l'étape suivante peut commencer au-dessus de l'écran
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 96) window.scrollTo({ top: 0 });
  }, [step]);

  return heading;
}
