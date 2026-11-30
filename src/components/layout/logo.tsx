import clsx from "clsx";

/** Logotype : le point vert est l'œil du croc. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("display leading-tight whitespace-nowrap text-blanc italic", className)}>
      Cocodrilo <span className="font-medium">del Nilo</span>
      <span aria-hidden="true" className="text-vert">
        .
      </span>
    </span>
  );
}
