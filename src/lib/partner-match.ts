import { haversineKm } from "@/lib/geo";

/* Pure matching steps, kept apart from the database code so they can be tested.
   The query has already excluded the viewer, blocked users, hidden profiles and
   trips that don't overlap; these steps pick one trip per traveller. */

type Point = { lat: number; lng: number };
type Span = { startDate: Date; endDate: Date };

/** One entry per traveller: their nearest trip inside the radius. Nearest first; ties by user id so the order is stable. */
export function closestPerTraveller<T extends Point & { userId: string }>(from: Point, candidates: T[], radiusKm: number): { t: T; km: number }[] {
  const best = new Map<string, { t: T; km: number }>();
  for (const c of candidates) {
    const km = haversineKm(from, c);
    if (km > radiusKm) continue;
    const prev = best.get(c.userId);
    if (!prev || km < prev.km) best.set(c.userId, { t: c, km });
  }
  return [...best.values()].sort((a, b) => a.km - b.km || a.t.userId.localeCompare(b.t.userId));
}

/** The days two trips share, from today at the earliest (days already past don't count). Null if none are left. */
export function sharedDays(a: Span, b: Span, today: Date): { start: Date; end: Date; days: number } | null {
  const start = new Date(Math.max(a.startDate.getTime(), b.startDate.getTime(), today.getTime()));
  const end = new Date(Math.min(a.endDate.getTime(), b.endDate.getTime()));
  if (end < start) return null;
  return { start, end, days: Math.round((end.getTime() - start.getTime()) / 86_400_000) + 1 };
}
