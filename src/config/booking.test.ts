import { test } from "node:test";
import assert from "node:assert/strict";
import { PAN_RE, maskPan, priceFor } from "./booking";

test("domestic trips carry GST only", () => {
  assert.deepEqual(priceFor(10_000, 2), { subtotal: 20_000, discount: 0, gst: 1_000, tcs: 0, total: 21_000 });
});

test("overseas trips add 2% TCS on the amount including GST, after discount", () => {
  // 20,000 - 2,000 = 18,000 taxable; GST 900; TCS 2% of 18,900 = 378
  assert.deepEqual(priceFor(10_000, 2, 2_000, true), { subtotal: 20_000, discount: 2_000, gst: 900, tcs: 378, total: 19_278 });
});

test("PAN format and masking", () => {
  assert.ok(PAN_RE.test("ABCDE1234F"));
  for (const bad of ["abcde1234f", "ABCD1234F", "ABCDE12345", "ABCDE1234", "1BCDE1234F"]) assert.ok(!PAN_RE.test(bad), bad);
  assert.equal(maskPan("ABCDE1234F"), "ABCDE****F");
});
