import { test } from "node:test";
import assert from "node:assert/strict";
import { keptMarker, splitPayments, type LedgerPayment } from "./ledger";

const pay = (id: string, amount: number, minute: number, status = "captured"): LedgerPayment => ({ id, status, amount, createdAt: new Date(2026, 0, 1, 0, minute) });
const ids = (r: ReturnType<typeof splitPayments>) => ({ kept: r.kept?.id ?? null, owed: r.owed.map((p) => p.id) });

test("confirmed: keeps the payment matching the total, owes the duplicate", () => {
  const r = splitPayments({ status: "confirmed", total: 500, notes: null, payments: [pay("a", 500, 1), pay("b", 500, 2)] });
  assert.deepEqual(ids(r), { kept: "a", owed: ["b"] });
});

test("confirmed: a payment at an old price is owed even if it came first", () => {
  const r = splitPayments({ status: "confirmed", total: 500, notes: null, payments: [pay("old", 400, 1), pay("new", 500, 2)] });
  assert.deepEqual(ids(r), { kept: "new", owed: ["old"] });
});

test("pending: never keeps money", () => {
  const r = splitPayments({ status: "pending", total: 500, notes: null, payments: [pay("old", 400, 1)] });
  assert.deepEqual(ids(r), { kept: null, owed: ["old"] });
});

test("cancelled with the kept marker keeps that payment", () => {
  const r = splitPayments({ status: "cancelled", total: 500, notes: `Cancelled. No refund (admin choice). ${keptMarker("a")}`, payments: [pay("a", 500, 1), pay("b", 500, 2)] });
  assert.deepEqual(ids(r), { kept: "a", owed: ["b"] });
});

test("cancelled the old way (no marker) still keeps the full payment", () => {
  const r = splitPayments({ status: "cancelled", total: 500, notes: "Cancelled 2026-01-01 by x. No refund (admin choice).", payments: [pay("a", 500, 1)] });
  assert.deepEqual(ids(r), { kept: "a", owed: [] });
});

test("cancelled without a no-refund note owes everything", () => {
  const r = splitPayments({ status: "cancelled", total: 500, notes: "Paid after the seat hold expired and the seats were taken. Full refund due.", payments: [pay("a", 500, 1)] });
  assert.deepEqual(ids(r), { kept: null, owed: ["a"] });
});

test("refunded payments are never owed again", () => {
  const r = splitPayments({ status: "refunded", total: 500, notes: null, payments: [pay("a", 500, 1, "refunded"), pay("b", 500, 2)] });
  assert.deepEqual(ids(r), { kept: null, owed: ["b"] });
});
