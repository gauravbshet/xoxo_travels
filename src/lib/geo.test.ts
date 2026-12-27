import { test } from "node:test";
import assert from "node:assert/strict";
import { boundingBox, haversineKm, nearbyDistance } from "./geo";
import { nearestCity } from "@/config/cities";

const mumbai = { lat: 19.076, lng: 72.8777 };
const pune = { lat: 18.5204, lng: 73.8567 };

test("haversine: Mumbai to Pune is about 120 km, zero to itself, symmetric", () => {
  const km = haversineKm(mumbai, pune);
  assert.ok(km > 115 && km < 125, String(km));
  assert.equal(haversineKm(mumbai, mumbai), 0);
  assert.equal(haversineKm(mumbai, pune), haversineKm(pune, mumbai));
});

test("bounding box holds every point inside the radius, and excludes far ones", () => {
  const box = boundingBox(mumbai.lat, mumbai.lng, 200);
  const inside = (p: { lat: number; lng: number }) => p.lat >= box.minLat && p.lat <= box.maxLat && p.lng >= box.minLng && p.lng <= box.maxLng;
  assert.ok(inside(pune));
  assert.ok(!inside({ lat: 28.6, lng: 77.2 }));
  // a point exactly 200 km due east is still inside the box
  assert.ok(inside({ lat: mumbai.lat, lng: mumbai.lng + 200 / (111.32 * Math.cos((mumbai.lat * Math.PI) / 180)) - 0.001 }));
});

test("nearby distance rounds to 5 km and never shows an exact figure", () => {
  assert.equal(nearbyDistance(2.2), "Less than 5 KM away");
  assert.equal(nearbyDistance(44.1), "45 KM away");
  assert.equal(nearbyDistance(47.6), "50 KM away");
  assert.equal(nearbyDistance(199.9), "200 KM away");
});

test("nearest listed city names a detected place, and null when nothing is close", () => {
  assert.equal(nearestCity({ lat: 18.53, lng: 73.85 }, haversineKm)?.key, "pune");
  assert.equal(nearestCity({ lat: 0, lng: 0 }, haversineKm), null);
});
