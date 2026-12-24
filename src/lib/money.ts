// Money maths and labels, shared by the site, the rate card, the admin and invoices.

type Price = number | string | null | undefined;

const n = (v: Price) => Math.max(0, Number(v) || 0);

const hasPrice = (p: Price): p is number | string => p !== null && p !== undefined && p !== "" && Number.isFinite(Number(p));

// Invoice line: `price` is the real price, `sale` the discounted one (empty = no discount). `paid` = this line is settled.
type Line = { price: Price; sale?: Price; paid?: boolean };
export const lineAmount = (i: Line) => (hasPrice(i.sale) ? n(i.sale) : n(i.price));
export const lineReal = (i: Line) => Math.max(n(i.price), lineAmount(i));

// Invoice totals. `real` = before any discount. Extra discount can't push the total below 0.
// Paid = lines marked paid + `paid` (advance / part payment), capped at the total.
export function totals(items: Line[], discount: Price, paid: Price) {
  const real = items.reduce((s, i) => s + lineReal(i), 0);
  const subtotal = items.reduce((s, i) => s + lineAmount(i), 0);
  const total = Math.max(0, subtotal - n(discount));
  const p = Math.min(n(paid) + items.reduce((s, i) => s + (i.paid ? lineAmount(i) : 0), 0), total);
  return { real, subtotal, saved: real - total, total, paid: p, due: total - p };
}

export type InvoiceStatus = "paid" | "partial" | "unpaid";
export const invoiceStatus = (t: { total: number; paid: number; due: number }): InvoiceStatus =>
  t.total > 0 && t.due === 0 ? "paid" : t.paid > 0 ? "partial" : "unpaid";
export const statusLabel: Record<InvoiceStatus, string> = { paid: "Paid", partial: "Partly paid", unpaid: "Unpaid" };

export const tk = (v: Price) => `৳${Number(v).toLocaleString("en-IN")}`;

// "৳200 / post", or null for "Message for price". Public pages pass pub=true so rate-card-only prices stay hidden.
export const priceLabel = (price: Price, unit = "", { pub = false, hide = false } = {}) =>
  !hasPrice(price) || (pub && hide) ? null : `${tk(price)}${unit ? ` ${unit}` : ""}`;

// Lowest public price of a service ("from ৳800"), or null when every price is "Message for price" / rate card only.
export function fromPrice(items: { price: Price; hide?: boolean }[]) {
  const p = items.filter((i) => !i.hide && hasPrice(i.price)).map((i) => Number(i.price));
  return p.length ? Math.min(...p) : null;
}

// What a client saves against the "worth" / real price: { amount, pct } or null.
export function saving(price: Price, worth: Price) {
  if (!hasPrice(price) || !hasPrice(worth) || Number(worth) <= Number(price)) return null;
  const p = Number(price);
  const w = Number(worth);
  return { amount: w - p, pct: Math.round((1 - p / w) * 100) };
}
