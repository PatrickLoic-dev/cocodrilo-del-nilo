export type Currency = "XOF" | "XAF" | "CAD";

/** XOF et XAF ont la même valeur : un seul montant pour les deux. */
export type Price = { xof?: number; cad: number; monthly?: boolean };

const NBSP = " ";

// Séparateur de milliers fixe : toLocaleString diffère entre Node et les navigateurs (erreur d'hydratation)
export const group = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, NBSP);

const unit = (currency: Currency) => (currency === "CAD" ? `$${NBSP}CA` : currency);

export const formatAmount = (n: number, currency: Currency) => `${group(n)}${NBSP}${unit(currency)}`;

export const amountIn = (price: Price, currency: Currency) => (currency === "CAD" ? price.cad : price.xof);

const suffix = (price: Price) => (price.monthly ? " / mois" : "");

/** « dès 300 000 XOF ». Sans montant en francs CFA, le prix reste affiché en dollars canadiens. */
export function priceLabel(price: Price, currency: Currency) {
  const local = amountIn(price, currency);
  const label = local === undefined ? formatAmount(price.cad, "CAD") : formatAmount(local, currency);
  return `dès ${label}${suffix(price)}`;
}

/** « dès 700 $ CA · 300 000 XOF », pour les fiches qui affichent les deux devises */
export function dualPriceLabel(price: Price) {
  const amounts = [formatAmount(price.cad, "CAD")];
  if (price.xof !== undefined) amounts.push(formatAmount(price.xof, "XOF"));
  return `dès ${amounts.join(" · ")}${suffix(price)}`;
}
