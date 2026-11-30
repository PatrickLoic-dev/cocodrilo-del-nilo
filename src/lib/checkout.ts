import "server-only";
import type { Currency } from "./money";
import type { PaymentId } from "./payments";

export type Checkout = { reference: string; payment: PaymentId; currency: Currency; amount: number | null };

/**
 * Encaissement de l'acompte. Aucun prestataire n'est encore branché :
 * - en développement (ou avec PAYMENT_SIMULATION=1), le paiement est simulé ;
 * - en production, la commande est refusée plutôt que confirmée sans paiement.
 */
export async function startCheckout(checkout: Checkout): Promise<{ ok: true } | { ok: false; error: string }> {
  if (process.env.NODE_ENV !== "production" || process.env.PAYMENT_SIMULATION === "1") {
    console.info("[paiement simulé]", JSON.stringify(checkout));
    return { ok: true };
  }
  return {
    ok: false,
    error: "Le paiement en ligne n’est pas encore ouvert. Écrivez-nous sur WhatsApp pour finaliser votre commande.",
  };
}
