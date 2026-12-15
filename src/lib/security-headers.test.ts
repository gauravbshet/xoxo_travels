import { test } from "node:test";
import assert from "node:assert/strict";
import { buildCsp } from "./security-headers";

test("CSP allows Clerk's bot-protection script", () => {
  assert.match(buildCsp(), /script-src[^;]*https:\/\/cdn\.protect\.clerk\.com/);
});
