import { test } from "node:test";
import assert from "node:assert/strict";
import { closestPerTraveller, sharedDays } from "./partner-match";

const goa = { lat: 15.5, lng: 73.8 };
const d = (s: string) => new Date(s);

test("one entry per traveller, keeping their nearest trip", () => {
  const r = closestPerTraveller(goa, [
    { userId: "a", lat: 15.9, lng: 73.8, id: "a-far" },
    { userId: "a", lat: 15.51, lng: 73.8, id: "a-near" },
    { userId: "b", lat: 15.6, lng: 73.8, id: "b" },
  ], 200);
  assert.deepEqual(r.map((x) => x.t.id), ["a-near", "b"]);
});

test("trips outside the radius are dropped", () => {
  const r = closestPerTraveller(goa, [{ userId: "a", lat: 19.0, lng: 72.8 }], 200); // ~400 km away
  assert.equal(r.length, 0);
});

test("equal distances sort by user id, so the order never flips", () => {
  const r = closestPerTraveller(goa, [{ userId: "z", ...goa }, { userId: "m", ...goa }], 200);
  assert.deepEqual(r.map((x) => x.t.userId), ["m", "z"]);
});

test("shared days count both ends", () => {
  const s = sharedDays({ startDate: d("2026-12-15"), endDate: d("2026-12-30") }, { startDate: d("2026-12-13"), endDate: d("2026-12-20") }, d("2026-12-01"));
  assert.deepEqual(s && { start: s.start.toISOString().slice(0, 10), end: s.end.toISOString().slice(0, 10), days: s.days }, { start: "2026-12-15", end: "2026-12-20", days: 6 });
});

test("days already past don't count", () => {
  const s = sharedDays({ startDate: d("2026-12-01"), endDate: d("2026-12-20") }, { startDate: d("2026-12-01"), endDate: d("2026-12-20") }, d("2026-12-13"));
  assert.equal(s?.days, 8);
});

test("no overlap gives null", () => {
  assert.equal(sharedDays({ startDate: d("2026-12-01"), endDate: d("2026-12-05") }, { startDate: d("2026-12-06"), endDate: d("2026-12-09") }, d("2026-11-01")), null);
});
