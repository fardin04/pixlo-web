// Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { signParams } from "./cloudinary.ts";

test("signature matches Cloudinary's documented example", () => {
  const params = { timestamp: 1315060510, public_id: "sample_image", eager: "w_400,h_300,c_pad|w_260,h_200,c_crop" };
  assert.equal(signParams(params, "abcd"), "bfd09f95f331f558cbd1320e67aa8d488770583e");
});

test("empty values are left out, arrays joined with commas", () => {
  assert.equal(signParams({ b: [1, 2], a: "", c: undefined, timestamp: 1 }, "s"), signParams({ b: "1,2", timestamp: 1 }, "s"));
});
