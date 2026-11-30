import type { Currency } from "./money";

type Method = { id: string; label: string; hint: string; currencies: readonly Currency[] };

export const paymentMethods = [
  { id: "wave", label: "Wave", hint: "Paiement mobile · Sénégal", currencies: ["XOF"] },
  { id: "orange-money", label: "Orange Money", hint: "Paiement mobile", currencies: ["XOF", "XAF"] },
  { id: "paypal", label: "PayPal", hint: "Compte PayPal ou carte", currencies: ["XOF", "XAF", "CAD"] },
  { id: "carte", label: "Carte bancaire", hint: "Visa, Mastercard", currencies: ["XOF", "XAF", "CAD"] },
] as const satisfies readonly Method[];

export type PaymentId = (typeof paymentMethods)[number]["id"];

/** Wave et Orange Money en XOF, Orange Money en XAF, PayPal et carte partout */
export const methodsFor = (currency: Currency) =>
  paymentMethods.filter((method) => (method.currencies as readonly Currency[]).includes(currency));
