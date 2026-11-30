import { Fragment } from "react";
import clsx from "clsx";

/** Fil d'étapes : fait (blanc) · en cours (vert) · à venir (contour). `current` commence à 1. */
export function Stepper({ label, steps, current }: { label: string; steps: readonly string[]; current: number }) {
  return (
    <ol aria-label={label} className="flex flex-wrap items-center gap-x-3 gap-y-2.5" data-print="hide">
      {steps.map((step, i) => {
        const n = i + 1;
        const done = n < current;
        const now = n === current;
        return (
          <Fragment key={step}>
            <li aria-current={now ? "step" : undefined} className="flex items-center gap-2 text-small">
              <span
                className={clsx(
                  "inline-flex size-7 items-center justify-center rounded-full border font-mono text-label",
                  done && "border-blanc bg-blanc text-noir",
                  now && "border-vert bg-vert text-noir",
                  !done && !now && "border-ardoise text-gris",
                )}
              >
                {done ? "✓" : n}
              </span>
              <span className={clsx(done && "text-blanc", now && "font-semibold text-blanc", !done && !now && "text-gris")}>{step}</span>
              {done && <span className="sr-only">(terminé)</span>}
              {n < steps.length && (
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" className="ml-3 flex-none text-ardoise">
                  <path d="M5 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}
