import type { Edition, Tier } from "@/content/editions";
import { cities, type City } from "@/content/villes";
import { amountIn } from "./money";

/**
 * Montants d'une commande, ou null si le palier n'a pas de prix dans cette devise.
 * Le client les affiche, le serveur les recalcule : aucun montant ne vient du navigateur.
 */
export function quote(tier: Tier, city: City) {
  if (typeof tier.price === "string") return null;
  const total = amountIn(tier.price, city.currency);
  if (total === undefined) return null;
  const monthly = Boolean(tier.price.monthly);
  // Acompte de 50 % pour un projet ; les modalités d'un abonnement restent à confirmer
  return { total, monthly, deposit: monthly ? null : total / 2 };
}

/** Villes dont la devise a un prix pour ce palier (certains n'existent qu'en dollars canadiens) */
export const billableCities = (tier: Tier) => cities.filter((city) => quote(tier, city) !== null);

/** Édition et palier demandés s'ils sont commandables, sinon null */
export function findOrderable(edition: Edition | undefined, tierId: string | undefined) {
  const tier = tierId ? edition?.tiers.find((t) => t.id === tierId) : edition?.tiers[0];
  return edition && tier && billableCities(tier).length > 0 ? { edition, tier } : null;
}

/** Sans prix ferme, « Commander » devient une demande via le brief */
export const orderHref = (edition: Edition, tier: Tier) =>
  billableCities(tier).length > 0 ? `/commande?edition=${edition.slug}&palier=${tier.id}` : "/brief";
