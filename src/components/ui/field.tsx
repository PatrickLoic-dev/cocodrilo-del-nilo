"use client";

import clsx from "clsx";
import type { ComponentProps } from "react";

const control =
  "w-full min-h-13 border bg-graphite px-4 py-3.5 text-copy text-blanc placeholder:text-gris " +
  "transition-colors duration-(--d-ui) hover:border-gris focus-visible:border-vert";

type Shared = { id: string; label: string; optional?: boolean; error?: string; pill?: boolean };

function Wrapper({ id, label, optional, error, children }: Shared & { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-body font-semibold">
        {label}
        {optional && <span className="font-normal text-gris"> (facultatif)</span>}
      </label>
      {children}
      {error && (
        <span id={`${id}-error`} role="alert" className="text-small text-rose">
          {error}
        </span>
      )}
    </div>
  );
}

const state = ({ id, error }: Shared) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

/** Champ sur fond noir : libellé toujours visible, erreur en texte et pas seulement en couleur. */
export function TextField({ label, optional, error, pill, className, ...props }: ComponentProps<"input"> & Shared) {
  const shared = { id: props.id, label, optional, error };
  return (
    <Wrapper {...shared}>
      <input
        required={!optional}
        {...props}
        {...state(shared)}
        className={clsx(control, pill ? "rounded-full" : "rounded-[0.875rem]", error ? "border-rose" : "border-ligne", className)}
      />
    </Wrapper>
  );
}

export function TextArea({ label, optional, error, className, ...props }: ComponentProps<"textarea"> & Shared) {
  const shared = { id: props.id, label, optional, error };
  return (
    <Wrapper {...shared}>
      <textarea
        rows={3}
        maxLength={1000}
        required={!optional}
        {...props}
        {...state(shared)}
        className={clsx(control, "resize-y rounded-[0.875rem]", error ? "border-rose" : "border-ligne", className)}
      />
    </Wrapper>
  );
}
