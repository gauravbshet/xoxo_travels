"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Compass, LocateFixed, MapPin, SearchX, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button, Input, Select, Skeleton } from "@/components/ui";
import { cities, cityByKey, nearestCity } from "@/config/cities";
import { partners as rules } from "@/config/partners";
import { profile } from "@/config/profile";
import { haversineKm } from "@/lib/geo";
import { activeFilterCount, defaultFilters, filterKeys, filterParams, type NearbyFilters } from "@/lib/nearby-filters";
import { searchNearby } from "@/app/(site)/partners/actions";
import type { MatchCard } from "@/lib/partners";
import { PartnerCard } from "./partner-card";

/* "Find My Travel Partner": asks the browser for a location only when the button
   is pressed (or lets you pick a city), then lists travellers within the radius.
   The point lives in this component's state and goes to the server in the request
   body; it is never written to the URL or to storage. Only filters and a hand-picked
   city name go in the URL, so the page keeps its state when you page or come back. */

type Loc = { lat: number; lng: number; label: string; city?: string };
type Geo = "idle" | "locating" | "denied" | "error";
type Results = { key: string; cards: MatchCard[]; total: number };

const { minKm, maxKm, stepKm, pageSize, debounceMs } = rules.nearby;
const label = "block text-xs font-bold uppercase tracking-[0.08em] text-ink-soft";
const chip = (on: boolean) => cn("inline-flex h-9 items-center rounded-pill px-3.5 text-sm font-semibold transition-colors", on ? "bg-ink text-white" : "bg-cream-deep/70 text-ink-soft hover:bg-cream-deep hover:text-ink");

export function NearbyPartners({ initial, initialCity }: { initial: NearbyFilters; initialCity?: string }) {
  const start = cityByKey(initialCity);
  const [loc, setLoc] = React.useState<Loc | null>(start ? { lat: start.lat, lng: start.lng, label: start.name, city: start.key } : null);
  const [geo, setGeo] = React.useState<Geo>("idle");
  const [picking, setPicking] = React.useState(false);
  const [f, setF] = React.useState<NearbyFilters>(initial);
  const [res, setRes] = React.useState<Results | null>(null);
  const [error, setError] = React.useState<{ key: string; message: string } | null>(null);
  const [tick, setTick] = React.useState(0);
  // A result belongs to the exact search that asked for it, so "loading" is simply "no answer for this search yet".
  const key = JSON.stringify([f, loc?.lat, loc?.lng, tick]);
  const loading = Boolean(loc) && res?.key !== key && error?.key !== key;
  const set = (change: Partial<NearbyFilters>) => setF((p) => ({ ...p, page: 1, ...change }));

  const locate = () => {
    if (!("geolocation" in navigator)) { setGeo("error"); setPicking(true); return; }
    setGeo("locating");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const here = { lat: p.coords.latitude, lng: p.coords.longitude };
        const c = nearestCity(here, haversineKm);
        setLoc({ ...here, label: c ? `Near ${c.name}` : "Your current location" });
        setGeo("idle"); setPicking(false);
      },
      (e) => { setGeo(e.code === e.PERMISSION_DENIED ? "denied" : "error"); setPicking(true); },
      { enableHighAccuracy: false, timeout: 15_000, maximumAge: 600_000 },
    );
  };

  // Debounced, and a slower answer never overwrites a newer one.
  React.useEffect(() => {
    if (!loc) return;
    const t = setTimeout(async () => {
      let r: Awaited<ReturnType<typeof searchNearby>> | null = null;
      try { r = await searchNearby({ ...f, lat: loc.lat, lng: loc.lng }); } catch { /* shown below */ }
      if (r?.ok) setRes({ key, cards: r.cards, total: r.total });
      else setError({ key, message: r ? r.message : "We couldn't reach the server. Check your connection and try again." });
    }, debounceMs);
    return () => clearTimeout(t); // a newer change cancels the pending search
  }, [key, f, loc]);

  // Filters and a hand-picked city are kept in the URL (never coordinates).
  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    filterKeys.forEach((k) => q.delete(k));
    filterParams(f).forEach((v, k) => q.set(k, v));
    if (loc?.city) q.set("nloc", loc.city);
    const s = q.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${s ? `?${s}` : ""}`);
  }, [f, loc?.city]);

  const pages = res ? Math.max(1, Math.ceil(res.total / pageSize)) : 1;
  const active = activeFilterCount(f);
  const toggle = (key: "interests" | "languages", v: string) =>
    set({ [key]: (f[key] as string[]).includes(v) ? (f[key] as string[]).filter((x) => x !== v) : [...f[key], v] } as Partial<NearbyFilters>);

  return (
    <section aria-labelledby="nearby-h" className="mt-6 rounded-xl bg-paper p-4 shadow-card sm:p-6 lg:mt-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-700">Nearby</p>
          <h2 id="nearby-h" className="mt-1 text-balance text-2xl sm:text-3xl">Travel partners near you</h2>
          <p className="mt-1 text-ink-soft">See who&apos;s within {f.km} KM. We only show a rounded distance, never where anyone is.</p>
        </div>
        <Button onClick={locate} disabled={geo === "locating"} className="w-full sm:w-auto">
          <LocateFixed className="size-4" aria-hidden="true" /> {geo === "locating" ? "Finding you..." : "Find My Travel Partner"}
        </Button>
      </div>

      {geo === "denied" && <p role="status" className="mt-4 rounded-md bg-coral-50 px-4 py-3 text-sm text-coral-700">Location is blocked, so pick your city below instead. You can allow it in your browser&apos;s site settings any time.</p>}
      {geo === "error" && <p role="status" className="mt-4 rounded-md bg-coral-50 px-4 py-3 text-sm text-coral-700">We couldn&apos;t get your location. Pick your city below instead.</p>}

      {(loc || picking) && (
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          {loc && <p className="inline-flex items-center gap-1.5 font-semibold text-ink"><MapPin className="size-4 text-sky-600" aria-hidden="true" /> {loc.label}</p>}
          {!picking && <button type="button" onClick={() => setPicking(true)} className="text-sm font-semibold text-sky-700 underline-offset-4 hover:underline">Change location</button>}
          {picking && (
            <div className="w-full sm:w-72">
              <label htmlFor="nearby-city" className="sr-only">Your city</label>
              <Select id="nearby-city" value={loc?.city ?? ""} onChange={(e) => { const c = cityByKey(e.target.value); if (c) { setLoc({ lat: c.lat, lng: c.lng, label: c.name, city: c.key }); setGeo("idle"); set({}); } }}>
                <option value="" disabled>Choose your city</option>
                {cities.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}
              </Select>
            </div>
          )}
        </div>
      )}

      {!loc && !picking && (
        <p className="mt-4 text-sm text-ink-soft">Press the button to share your location, or <button type="button" onClick={() => setPicking(true)} className="font-semibold text-sky-700 underline-offset-4 hover:underline">pick your city</button>. We use it for this search only and don&apos;t save it.</p>
      )}

      {loc && (
        <>
          <div className="mt-6 border-t border-line/70 pt-5 sm:max-w-xs">
              <label htmlFor="nearby-sort" className={label}>Sort by</label>
              <Select id="nearby-sort" className="mt-1.5" value={f.sort} onChange={(e) => set({ sort: e.target.value as NearbyFilters["sort"] })}>
                <option value="nearest">Nearest</option>
                <option value="recent">Recently active</option>
                <option value="date">Travel date</option>
              </Select>
          </div>

          <details className="group mt-5 rounded-lg border border-line/70" open={active > 0}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-4 py-3 font-semibold text-ink">
              <SlidersHorizontal className="size-4" aria-hidden="true" /> Filters{active > 0 && <span className="rounded-pill bg-ink px-2 text-xs text-white">{active}</span>}
            </summary>
            <div className="grid gap-5 border-t border-line/70 p-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="sm:col-span-2 lg:col-span-3">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="nearby-km" className={label}>Search radius</label>
                  <output htmlFor="nearby-km" className="font-display text-lg font-bold text-ink">{f.km} KM</output>
                </div>
                <input id="nearby-km" type="range" min={minKm} max={maxKm} step={stepKm} value={f.km} onChange={(e) => set({ km: Number(e.target.value) })} className="mt-2 h-8 w-full cursor-pointer accent-sky-600" aria-valuetext={`${f.km} KM`} />
                <div className="flex justify-between text-xs text-ink-mute"><span>{minKm} KM</span><span>{maxKm} KM</span></div>
              </div>
              <div>
                <label htmlFor="nf-gender" className={label}>Gender</label>
                <Select id="nf-gender" className="mt-1.5" value={f.gender ?? ""} onChange={(e) => set({ gender: (e.target.value || undefined) as NearbyFilters["gender"] })}>
                  <option value="">Anyone</option>
                  {profile.genders.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
                </Select>
              </div>
              <div>
                <span className={label}>Age</span>
                <div className="mt-1.5 flex items-center gap-2">
                  <Input aria-label="Minimum age" type="number" inputMode="numeric" min={profile.minAge} max={99} placeholder={`Min ${profile.minAge}`} value={f.minAge ?? ""} onChange={(e) => set({ minAge: e.target.value ? Number(e.target.value) : undefined })} />
                  <span aria-hidden="true">–</span>
                  <Input aria-label="Maximum age" type="number" inputMode="numeric" min={profile.minAge} max={99} placeholder="Max 99" value={f.maxAge ?? ""} onChange={(e) => set({ maxAge: e.target.value ? Number(e.target.value) : undefined })} />
                </div>
              </div>
              <div>
                <label htmlFor="nf-dest" className={label}>Destination</label>
                <Input id="nf-dest" className="mt-1.5" maxLength={60} placeholder="e.g. Goa" value={f.dest ?? ""} onChange={(e) => set({ dest: e.target.value || undefined })} />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <span className={label}>Travel dates</span>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <button type="button" className={chip(f.when === "any")} aria-pressed={f.when === "any"} onClick={() => set({ when: "any" })}>Flexible</button>
                  <button type="button" className={chip(f.when === "upcoming")} aria-pressed={f.when === "upcoming"} onClick={() => set({ when: "upcoming" })}>Next 30 days</button>
                  <button type="button" className={chip(f.when === "range")} aria-pressed={f.when === "range"} onClick={() => set({ when: "range", from: f.from ?? new Date().toISOString().slice(0, 10), to: f.to ?? new Date(Date.now() + 14 * 86_400_000).toISOString().slice(0, 10) })}>Pick dates</button>
                  {f.when === "range" && (
                    <>
                      <Input aria-label="From" type="date" className="h-9 w-40" value={f.from ?? ""} onChange={(e) => set({ from: e.target.value || undefined, to: f.to && e.target.value > f.to ? e.target.value : f.to })} />
                      <Input aria-label="To" type="date" className="h-9 w-40" min={f.from} value={f.to ?? ""} onChange={(e) => set({ to: e.target.value || undefined })} />
                    </>
                  )}
                </div>
              </div>
              <Chips title="Interests" options={profile.interests} value={f.interests} onToggle={(v) => toggle("interests", v)} />
              <Chips title="Languages" options={profile.languages} value={f.languages} onToggle={(v) => toggle("languages", v)} />
              <div className="flex items-end sm:col-span-2 lg:col-span-1 lg:justify-end">
                <Button variant="outline" disabled={active === 0} onClick={() => set({ ...defaultFilters, gender: undefined, minAge: undefined, maxAge: undefined, from: undefined, to: undefined, dest: undefined, sort: f.sort })}>Clear All Filters</Button>
              </div>
            </div>
          </details>

          <div className="mt-6" aria-live="polite" aria-busy={loading}>
            {error?.key === key ? (
              <Empty icon={SearchX} title="We couldn't load travellers" blurb={error.message} action={<Button onClick={() => setTick((n) => n + 1)}>Try again</Button>} />
            ) : !res || (loading && res.cards.length === 0 && res.key !== key) ? (
              <Skeletons />
            ) : (
              <>
                <p className="mb-4 font-semibold text-ink">{res.total} {res.total === 1 ? "travel partner" : "travel partners"} within {f.km} KM</p>
                {res.cards.length === 0 ? (
                  <Empty icon={Compass} title="Nobody here yet" blurb={`No travel partners found within ${f.km} KM. Try increasing your search radius or adjusting your filters.`} />
                ) : (
                  <ul className={cn("grid gap-5 transition-opacity sm:grid-cols-2 2xl:grid-cols-3", loading && "opacity-50")}>
                    {res.cards.map((m) => <li key={m.userId} className="min-w-0"><PartnerCard m={m} onSent={() => setTick((n) => n + 1)} /></li>)}
                  </ul>
                )}
                {pages > 1 && (
                  <nav className="mt-6 flex items-center justify-center gap-3" aria-label="Pages">
                    <Button variant="outline" disabled={f.page <= 1} onClick={() => setF({ ...f, page: f.page - 1 })}><ChevronLeft className="size-4" aria-hidden="true" /> Previous</Button>
                    <span className="text-sm text-ink-soft">Page {f.page} of {pages}</span>
                    <Button variant="outline" disabled={f.page >= pages} onClick={() => setF({ ...f, page: f.page + 1 })}>Next <ChevronRight className="size-4" aria-hidden="true" /></Button>
                  </nav>
                )}
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
}

function Chips({ title, options, value, onToggle }: { title: string; options: readonly string[]; value: string[]; onToggle: (v: string) => void }) {
  return (
    <div role="group" aria-label={title} className="sm:col-span-2 lg:col-span-1">
      <span className={label}>{title}</span>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {options.map((o) => <button key={o} type="button" aria-pressed={value.includes(o)} className={chip(value.includes(o))} onClick={() => onToggle(o)}>{o}</button>)}
      </div>
    </div>
  );
}

function Empty({ icon: Icon, title, blurb, action }: { icon: typeof Compass; title: string; blurb: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-cream/60 px-6 py-10 text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-pill bg-sky-50 text-sky-700"><Icon className="size-6" aria-hidden="true" /></span>
      <h3 className="mt-4 text-xl">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-ink-soft">{blurb}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

function Skeletons() {
  return (
    <div aria-label="Loading travel partners" className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="overflow-hidden rounded-lg bg-paper shadow-card">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-3 p-5"><Skeleton className="h-12" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-11 rounded-pill" /></div>
        </div>
      ))}
    </div>
  );
}
