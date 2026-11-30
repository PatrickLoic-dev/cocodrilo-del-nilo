import clsx from "clsx";
import { EyeDot } from "@/components/motion/eye-dot";

/** Logotype : le point vert est l'œil du croc. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("display leading-tight whitespace-nowrap text-blanc italic", className)}>
      Cocodrilo <span className="font-medium">del Nilo</span>
      <EyeDot />
    </span>
  );
}
