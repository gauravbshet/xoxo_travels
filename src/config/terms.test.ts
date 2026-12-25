import { test } from "node:test";
import assert from "node:assert/strict";
import { acceptPath, safeNext } from "./terms";

test("safeNext keeps same-site paths and rejects everything else", () => {
  assert.equal(safeNext("/checkout?package=goa&travelers=2"), "/checkout?package=goa&travelers=2");
  for (const bad of ["https://evil.com", "//evil.com", "/\\evil.com", "javascript:alert(1)", "evil", "", undefined, 5, "/ok\r\nSet-Cookie: x=1", "/accept-terms?next=/x"]) {
    assert.equal(safeNext(bad), "/account", String(bad));
  }
});

test("acceptPath encodes the return URL so its query survives", () => {
  assert.equal(acceptPath("/checkout?a=1&b=2"), "/accept-terms?next=%2Fcheckout%3Fa%3D1%26b%3D2");
});
