"use client";

import { useRef, type ComponentProps } from "react";
import { duration, gsap, motionOk, useGSAP } from "@/lib/gsap";

/**
 * L'affût : 1,5 s de calme, puis le titre frappe en 300 ms.
 * L'état initial et le secours sans script vivent dans globals.css ([data-strike]).
 */
export function StrikeTitle(props: ComponentProps<"h1">) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(motionOk, () => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 28, scale: 1.05, transformOrigin: "0% 100%" },
        { opacity: 1, y: 0, scale: 1, delay: duration.wait, duration: duration.strike, ease: "strike" },
      );
    });
  });

  return <h1 ref={ref} data-strike {...props} />;
}
