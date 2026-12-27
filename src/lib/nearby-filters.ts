import { z } from "zod";
import { partners as rules } from "@/config/partners";
import { profile } from "@/config/profile";

/* Filters for nearby partner search. Shared by the page, the form and the server
   action; the server re-validates everything, so nothing here is trusted. */

const { minKm, maxKm, stepKm } = rules.nearby;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const iso = z.string().regex(ISO).refine((v) => !Number.isNaN(Date.parse(v)), "Invalid date");
const interest = z.enum(profile.interests);
const language = z.enum(profile.languages);

export const sorts = ["nearest", "recent", "date"] as const;
export const whens = ["any", "upcoming", "range"] as const;
export const genders = ["female", "male", "other", "prefer_not_to_say"] as const;

export const filterSchema = z.object({
  km: z.number().int().min(minKm).max(maxKm).refine((v) => (v - minKm) % stepKm === 0, "Invalid radius").default(rules.radiusKm),
  sort: z.enum(sorts).default("nearest"),
  page: z.number().int().min(1).max(200).default(1),
  gender: z.enum(genders).optional(),
  minAge: z.number().int().min(profile.minAge).max(99).optional(),
  maxAge: z.number().int().min(profile.minAge).max(99).optional(),
  when: z.enum(whens).default("any"),
  from: iso.optional(),
  to: iso.optional(),
  dest: z.string().trim().max(60).optional(),
  interests: z.array(interest).max(profile.interests.length).default([]),
  languages: z.array(language).max(profile.languages.length).default([]),
}).refine((v) => v.minAge === undefined || v.maxAge === undefined || v.minAge <= v.maxAge, { message: "Minimum age is above maximum age", path: ["minAge"] })
  .refine((v) => v.when !== "range" || (v.from && v.to && v.from <= v.to), { message: "Pick a valid date range", path: ["from"] });

export type NearbyFilters = z.infer<typeof filterSchema>;

/** The searcher's point. Only ever sent to the server in a request body, never put in a URL. */
export const nearbySchema = filterSchema.safeExtend({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) });
export type NearbyQuery = z.infer<typeof nearbySchema>;

export const defaultFilters: NearbyFilters = filterSchema.parse({});

const list = (v: string | undefined) => (v ? v.split(",").filter(Boolean) : undefined);
const num = (v: string | undefined) => (v === undefined || v === "" ? undefined : Number(v));

/** URL keys used by nearby search (prefixed so they never clash with the trip filters). `nloc` is a listed city, set by hand only. */
export const filterKeys = ["nkm", "nsort", "npage", "ng", "namin", "namax", "nwhen", "nfrom", "nto", "ndest", "nint", "nlang", "nloc"];

/** Filters in the page URL (anything invalid falls back to the defaults). */
export function parseFilters(sp: Record<string, string | undefined>): NearbyFilters {
  const r = filterSchema.safeParse({
    km: num(sp.nkm), sort: sp.nsort, page: num(sp.npage), gender: sp.ng, minAge: num(sp.namin), maxAge: num(sp.namax),
    when: sp.nwhen, from: sp.nfrom, to: sp.nto, dest: sp.ndest || undefined, interests: list(sp.nint), languages: list(sp.nlang),
  });
  return r.success ? r.data : defaultFilters;
}

/** The URL form of filters; only non-default values are written. */
export function filterParams(f: NearbyFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.km !== defaultFilters.km) p.set("nkm", String(f.km));
  if (f.sort !== "nearest") p.set("nsort", f.sort);
  if (f.page > 1) p.set("npage", String(f.page));
  if (f.gender) p.set("ng", f.gender);
  if (f.minAge) p.set("namin", String(f.minAge));
  if (f.maxAge) p.set("namax", String(f.maxAge));
  if (f.when !== "any") p.set("nwhen", f.when);
  if (f.when === "range") { if (f.from) p.set("nfrom", f.from); if (f.to) p.set("nto", f.to); }
  if (f.dest) p.set("ndest", f.dest);
  if (f.interests.length) p.set("nint", f.interests.join(","));
  if (f.languages.length) p.set("nlang", f.languages.join(","));
  return p;
}

/** How many filters (radius counts once it's off the default) are on, for "Clear all filters". */
export const activeFilterCount = (f: NearbyFilters) =>
  [f.km !== defaultFilters.km, f.gender, f.minAge, f.maxAge, f.when !== "any", f.dest, f.interests.length, f.languages.length].filter(Boolean).length;
