/* Bump `version` whenever the Terms change in a way users must agree to again.
   Everyone who accepted an older version is asked once more before they can book, pay or use Find a Partner. */
export const terms = {
  version: "2026-12-25",
  updated: "25 December 2026",
} as const;

export const acceptPath = (next: string) => `/accept-terms?next=${encodeURIComponent(next)}`;

/** Return URLs come from the query string, so only same-site paths are allowed (no "//host", no "/\host"). */
export function safeNext(v: unknown) {
  return typeof v === "string" && /^\/(?![/\\])/.test(v) && !/[\r\n]/.test(v) && !v.startsWith("/accept-terms") ? v : "/account";
}
