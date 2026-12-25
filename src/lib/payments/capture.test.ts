import { test } from "node:test";
import assert from "node:assert/strict";
import { ensureCaptured, type RzpPayment } from "./capture";

const pay = (status: string): RzpPayment => ({ id: "pay_1", status, amount: 5000, currency: "INR", order_id: "order_1" });

test("a captured payment is accepted without capturing again", async () => {
  let captures = 0;
  const r = await ensureCaptured(async () => pay("captured"), async () => { captures++; return pay("captured"); }, "pay_1");
  assert.equal(r?.status, "captured");
  assert.equal(captures, 0);
});

test("an authorized payment is captured, then accepted", async () => {
  const r = await ensureCaptured(async () => pay("authorized"), async (p) => ({ ...p, status: "captured" }), "pay_1");
  assert.equal(r?.status, "captured");
});

test("if capture fails because auto-capture just ran, the re-read decides", async () => {
  let reads = 0;
  const get = async () => pay(++reads === 1 ? "authorized" : "captured");
  const r = await ensureCaptured(get, async () => { throw new Error("already captured"); }, "pay_1");
  assert.equal(r?.status, "captured");
});

test("failed or unfinished payments are never treated as paid", async () => {
  for (const s of ["failed", "created", "refunded"]) assert.equal(await ensureCaptured(async () => pay(s), async (p) => p, "pay_1"), null, s);
  assert.equal(await ensureCaptured(async () => pay("authorized"), async () => { throw new Error("x"); }, "pay_1"), null);
});
