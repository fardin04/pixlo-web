const n = (v) => Math.max(0, Number(v) || 0);

// Money maths for the invoice page. Discount can't push the total below 0; advance can't exceed the total.
export function totals(items, discount, advance) {
  const subtotal = items.reduce((s, i) => s + n(i.price), 0);
  const total = Math.max(0, subtotal - n(discount));
  const paid = Math.min(n(advance), total);
  return { subtotal, total, paid, due: total - paid };
}

export const tk = (v) => `৳${Number(v).toLocaleString("en-IN")}`;
