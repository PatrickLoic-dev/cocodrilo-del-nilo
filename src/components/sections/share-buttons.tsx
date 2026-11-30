"use client";

import { useState } from "react";
import { Button, buttonClass } from "@/components/ui/button";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} {...external} className={buttonClass({ variant: "solid" })}>
        Partager sur WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        {...external}
        className={buttonClass({ variant: "outline" })}
      >
        LinkedIn
      </a>
      <Button variant="outline" onClick={copy}>
        <span aria-live="polite">{{ idle: "Copier le lien", copied: "Lien copié ✓", failed: "Copie impossible" }[status]}</span>
      </Button>
    </div>
  );
}
