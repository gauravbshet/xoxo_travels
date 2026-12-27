import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultFilters, filterParams, nearbySchema, parseFilters } from "./nearby-filters";

const base = { lat: 19.07, lng: 72.87 };

test("defaults: 200 KM, nearest first, page 1, no filters", () => {
  const r = nearbySchema.parse(base);
  assert.equal(r.km, 200);
  assert.equal(r.sort, "nearest");
  assert.equal(r.page, 1);
  assert.deepEqual(r.interests, []);
});

test("radius must be 50-350 in steps of 10", () => {
  for (const km of [50, 200, 350]) assert.ok(nearbySchema.safeParse({ ...base, km }).success, String(km));
  for (const km of [40, 355, 205, 360, 0, -50, 200.5, "200"]) assert.ok(!nearbySchema.safeParse({ ...base, km }).success, String(km));
});

test("coordinates must be real latitudes and longitudes", () => {
  assert.ok(!nearbySchema.safeParse({ ...base, lat: 91 }).success);
  assert.ok(!nearbySchema.safeParse({ ...base, lng: -181 }).success);
  assert.ok(!nearbySchema.safeParse({ lat: 19 }).success);
  assert.ok(!nearbySchema.safeParse({ ...base, lat: "19" }).success);
});

test("filters reject junk: unknown sort, age out of range or reversed, bad dates, unknown interests", () => {
  const bad = [{ sort: "random" }, { gender: "x" }, { minAge: 17 }, { minAge: 40, maxAge: 30 }, { when: "range" }, { when: "range", from: "2026-12-10", to: "2026-12-01" },
    { when: "range", from: "2026-13-45", to: "2026-14-01" }, { interests: ["Skydiving"] }, { page: 0 }, { page: 1.5 }];
  for (const b of bad) assert.ok(!nearbySchema.safeParse({ ...base, ...b }).success, JSON.stringify(b));
});

test("valid filters pass", () => {
  const r = nearbySchema.safeParse({ ...base, km: 120, sort: "date", gender: "female", minAge: 25, maxAge: 35, when: "range", from: "2026-12-01", to: "2026-12-10", dest: " Goa ", interests: ["Treks"], languages: ["Hindi"], page: 2 });
  assert.ok(r.success);
  assert.equal(r.data.dest, "Goa");
});

test("URL filters round-trip, only non-defaults are written, and junk falls back to defaults", () => {
  assert.equal(filterParams(defaultFilters).toString(), "");
  const f = { ...defaultFilters, km: 150, sort: "recent" as const, interests: ["Food" as const], gender: "male" as const, page: 3 };
  const q = Object.fromEntries(filterParams(f));
  assert.deepEqual(JSON.parse(JSON.stringify(parseFilters(q))), JSON.parse(JSON.stringify(f)));
  assert.deepEqual(parseFilters({ nkm: "9999", nsort: "x" }), defaultFilters);
  assert.equal(Object.keys(q).some((k) => /lat|lng|loc/.test(k)), false);
});
