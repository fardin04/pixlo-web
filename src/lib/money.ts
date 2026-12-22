// Money maths and labels, shared by the site, the rate card, the admin and invoices.

type Price = number | string | null | undefined;

const n = (v: Price) => Math.max(0, Number(v) || 0);

// Invoice totals. Discount can't push the total below 0; advance can't exceed the total.
export function totals(items: { price: Price }[], discount: Price, advance: Price) {
  const subtotal = items.reduce((s, i) => s + n(i.price), 0);
  const total = Math.max(0, subtotal - n(discount));
  const paid = Math.min(n(advance), total);
  return { subtotal, total, paid, due: total - paid };
}

export const tk = (v: Price) => `৳${Number(v).toLocaleString("en-IN")}`;

const hasPrice = (p: Price): p is number | string => p !== null && p !== undefined && p !== "" && Number.isFinite(Number(p));

// "৳200 / post", or null for "Message for price". Public pages pass pub=true so rate-card-only prices stay hidden.
export const priceLabel = (price: Price, unit = "", { pub = false, hide = false } = {}) =>
  !hasPrice(price) || (pub && hide) ? null : `${tk(price)}${unit ? ` ${unit}` : ""}`;

// What a client saves against the "worth" / real price: { amount, pct } or null.
export function saving(price: Price, worth: Price) {
  if (!hasPrice(price) || !hasPrice(worth) || Number(worth) <= Number(price)) return null;
  const p = Number(price);
  const w = Number(worth);
  return { amount: w - p, pct: Math.round((1 - p / w) * 100) };
}
