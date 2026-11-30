import "server-only";

export type Lead = { kind: "brief" | "commande" | "newsletter"; reference: string; data: Record<string, unknown> };

/** Référence lisible au téléphone : CDN-2026-4F2A */
export function makeReference(prefix: "BRF" | "CDN" | "NWS") {
  return `${prefix}-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
}

/**
 * Point unique de livraison des demandes.
 * À brancher sur le canal retenu (e-mail, CRM Studio, WhatsApp Business) : rien d'autre ne change.
 */
export async function deliverLead(lead: Lead): Promise<void> {
  console.info("[lead]", JSON.stringify(lead));
}
