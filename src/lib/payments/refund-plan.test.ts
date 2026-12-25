import { test } from "node:test";
import assert from "node:assert/strict";
import { planRefund } from "./refund-plan";

test("nothing refunded yet: send the full target", () => {
  assert.deepEqual(planRefund([], 5000), { action: "send", amount: 5000 });
});

test("retry after a lost reply: the refund exists, send nothing", () => {
  assert.deepEqual(planRefund([{ id: "rfnd_1", amount: 2500, status: "processed" }], 2500), { action: "done", refundId: "rfnd_1" });
  assert.deepEqual(planRefund([{ id: "rfnd_1", amount: 2500, status: "created" }], 2500), { action: "done", refundId: "rfnd_1" });
});

test("a failed refund doesn't count, so it is sent again", () => {
  assert.deepEqual(planRefund([{ id: "rfnd_1", amount: 2500, status: "failed" }], 2500), { action: "send", amount: 2500 });
});

test("a smaller refund already exists: send only the rest", () => {
  assert.deepEqual(planRefund([{ id: "rfnd_1", amount: 1000, status: "processed" }], 2500), { action: "send", amount: 1500 });
});

test("more than the target was already refunded: send nothing", () => {
  assert.deepEqual(planRefund([{ id: "rfnd_1", amount: 5000, status: "processed" }], 2500), { action: "done", refundId: "rfnd_1" });
});
