// Run: node --test lib/invoice.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { totals, tk } from "./invoice.js";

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
