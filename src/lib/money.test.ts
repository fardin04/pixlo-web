// Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { totals, tk, priceLabel, saving } from "./money.ts";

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
  assert.deepEqual(totals(items, 2000, 5000), { subtotal: 20000, total: 18000, paid: 5000, due: 13000 });
});

test("empty / bad input and caps", () => {
  assert.deepEqual(totals([{ price: "" }, { price: "abc" }], "", ""), { subtotal: 0, total: 0, paid: 0, due: 0 });
  assert.deepEqual(totals([{ price: 1000 }], 5000, 0), { subtotal: 1000, total: 0, paid: 0, due: 0 });
  assert.deepEqual(totals([{ price: 1000 }], 0, 9000), { subtotal: 1000, total: 1000, paid: 1000, due: 0 });
});

test("lakh grouping", () => assert.equal(tk(150000), "৳1,50,000"));
