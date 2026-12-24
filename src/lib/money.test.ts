// Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { totals, tk, priceLabel, saving, invoiceStatus } from "./money.ts";

test("price labels", () => {
  assert.equal(priceLabel(200, "/ post"), "৳200 / post");
  assert.equal(priceLabel(null), null);
  assert.equal(priceLabel("", "/ post"), null);
  assert.equal(priceLabel(4000, "/ month", { pub: true, hide: true }), null); // rate card only
  assert.equal(priceLabel(4000, "/ month", { hide: true }), "৳4,000 / month");
});

test("savings", () => {
  assert.deepEqual(saving(2800, 3200), { amount: 400, pct: 13 });
  assert.equal(saving(3200, 3200), null);
  assert.equal(saving(null, 3200), null);
});

test("example from the brief", () => {
  const items = [{ price: 3000 }, { price: 7000 }, { price: "10000" }];
  assert.deepEqual(totals(items, 2000, 5000), { real: 20000, subtotal: 20000, saved: 2000, total: 18000, paid: 5000, due: 13000 });
});

test("real price crossed out, discount price charged", () => {
  const items = [{ price: 1000, sale: 800 }, { price: 500, sale: "" }, { price: "", sale: 300 }];
  assert.deepEqual(totals(items, 100, 0), { real: 1800, subtotal: 1600, saved: 300, total: 1500, paid: 0, due: 1500 });
  // a "discount" above the real price is just the price: nothing crossed out, nothing saved
  assert.deepEqual(totals([{ price: 500, sale: 700 }], 0, 0), { real: 700, subtotal: 700, saved: 0, total: 700, paid: 0, due: 700 });
});

test("empty / bad input and caps", () => {
  assert.deepEqual(totals([{ price: "" }, { price: "abc" }], "", ""), { real: 0, subtotal: 0, saved: 0, total: 0, paid: 0, due: 0 });
  assert.deepEqual(totals([{ price: 1000 }], 5000, 0), { real: 1000, subtotal: 1000, saved: 1000, total: 0, paid: 0, due: 0 });
  assert.deepEqual(totals([{ price: 1000 }], 0, 9000), { real: 1000, subtotal: 1000, saved: 0, total: 1000, paid: 1000, due: 0 });
});

test("paid / partly paid / unpaid", () => {
  assert.equal(invoiceStatus(totals([{ price: 1000 }], 0, 1000)), "paid");
  assert.equal(invoiceStatus(totals([{ price: 1000 }], 0, 400)), "partial");
  assert.equal(invoiceStatus(totals([{ price: 1000 }], 0, 0)), "unpaid");
  assert.equal(invoiceStatus(totals([], 0, 0)), "unpaid"); // empty invoice is not "paid"
});

test("lines marked paid count as paid, plus any part payment", () => {
  const items = [{ price: 1000, sale: 800, paid: true }, { price: 500 }];
  assert.deepEqual(totals(items, 0, 0), { real: 1500, subtotal: 1300, saved: 200, total: 1300, paid: 800, due: 500 });
  assert.deepEqual(totals(items, 0, 200), { real: 1500, subtotal: 1300, saved: 200, total: 1300, paid: 1000, due: 300 });
  assert.equal(invoiceStatus(totals(items.map((i) => ({ ...i, paid: true })), 300, 0)), "paid"); // capped at the total after discount
});

test("lakh grouping", () => assert.equal(tk(150000), "৳1,50,000"));
