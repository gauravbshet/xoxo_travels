import "server-only";
import { db } from "@/lib/db";
import { boundingBox, nearbyDistance, roughDistance } from "@/lib/geo";
import type { NearbyQuery } from "@/lib/nearby-filters";
import { profile as profileRules } from "@/config/profile";
import { closestPerTraveller, sharedDays } from "@/lib/partner-match";
import { ageOn, getProfileView } from "@/lib/profile";
import { publicUrl } from "@/lib/storage";
import { partners as rules } from "@/config/partners";
import { Prisma } from "@/generated/prisma/client";

/* Find a Partner data. Coordinates are read here and never returned to callers. */

const iso = (d: Date) => d.toISOString().slice(0, 10);
const todayIso = () => new Date().toISOString().slice(0, 10);

/** Profile fields every visible traveler must have filled in. */
export const completeProfile = {
  discoverable: true,
  ...(profileRules.partnerPhotoRequired ? { avatarKey: { not: null } } : {}),
  city: { not: null },
  dateOfBirth: { not: null },
  gender: { not: null },
  displayName: { not: "Traveler" },
} satisfies Prisma.ProfileWhereInput;

/** Everyone this user has blocked or been blocked by. */
export async function blockedIds(userId: string): Promise<string[]> {
  if (!db) return [];
  const rows = await db.block.findMany({ where: { OR: [{ blockerId: userId }, { blockedId: userId }] }, select: { blockerId: true, blockedId: true } });
  return [...new Set(rows.map((r) => (r.blockerId === userId ? r.blockedId : r.blockerId)))];
}

export async function areBlocked(a: string, b: string) {
  if (!db) return false;
  return (await db.block.count({ where: { OR: [{ blockerId: a, blockedId: b }, { blockerId: b, blockedId: a }] } })) > 0;
}

/** Can this user use Find a Partner, and if not, why. */
export async function partnerStatus(userId: string) {
  const p = await getProfileView(userId);
  const discoverable = db ? (await db.profile.findUnique({ where: { userId }, select: { discoverable: true } }))?.discoverable ?? false : false;
  return { profile: p, missing: p?.missing ?? [], discoverable, ready: Boolean(p && p.missing.length === 0 && discoverable) };
}

export type MyTrip = { id: string; destination: string; destinationId: string | null; startDate: string; endDate: string; note: string | null; cityLabel: string };

export async function myTrips(userId: string): Promise<MyTrip[]> {
  if (!db) return [];
  const rows = await db.partnerTrip.findMany({ where: { userId, active: true, endDate: { gte: new Date(todayIso()) } }, orderBy: { startDate: "asc" } });
  return rows.map((t) => ({ id: t.id, destination: t.destinationText, destinationId: t.destinationId, startDate: iso(t.startDate), endDate: iso(t.endDate), note: t.note, cityLabel: t.cityLabel }));
}

export type RequestState = "none" | "sent" | "received" | "connected" | "unavailable";

export type MatchCard = {
  userId: string;
  name: string;
  age: number | null;
  city: string;
  photoUrl: string | null;
  verified: boolean;
  gender: string | null;
  bio: string | null;
  sharedInterests: string[];
  sharedLanguages: string[];
  /** Everything on their profile; the shared ones are listed above. */
  interests: string[];
  languages: string[];
  /** Their trip's destination, as they named it. */
  destination: string;
  overlap: { start: string; end: string };
  /** Days both trips have in common, counting both ends. Null in nearby results, where `overlap` is their own trip. */
  togetherDays: number | null;
  distance: string;
  note: string | null;
  state: RequestState;
  conversationId: string | null;
};

/** Where each traveller stands with the viewer: none, sent, received, connected or unavailable. */
async function requestStates(viewerId: string, ids: string[]) {
  const reqs = ids.length ? await db!.partnerRequest.findMany({
    where: { OR: [{ fromId: viewerId, toId: { in: ids } }, { toId: viewerId, fromId: { in: ids } }] },
    select: { fromId: true, toId: true, status: true, conversation: { select: { id: true } } },
  }) : [];
  return (other: string): { state: RequestState; conversationId: string | null } => {
    const r = reqs.filter((x) => x.fromId === other || x.toId === other);
    const accepted = r.find((x) => x.status === "accepted");
    if (accepted) return { state: "connected", conversationId: accepted.conversation?.id ?? null };
    if (r.some((x) => x.toId === viewerId && x.status === "pending")) return { state: "received", conversationId: null };
    if (r.some((x) => x.fromId === viewerId && x.status === "pending")) return { state: "sent", conversationId: null };
    if (r.some((x) => x.status === "declined")) return { state: "unavailable", conversationId: null };
    return { state: "none", conversationId: null };
  };
}

/** Travelers going to the same place, on overlapping dates, within the radius of the viewer's trip location. */
export async function findMatches(viewerId: string, tripId: string, opts: { gender?: "female" | "male"; maxKm?: number } = {}): Promise<MatchCard[] | null> {
  if (!db) return null;
  const { gender } = opts;
  const radius = Math.min(opts.maxKm ?? rules.radiusKm, rules.radiusKm);
  const trip = await db.partnerTrip.findFirst({ where: { id: tripId, userId: viewerId, active: true } });
  if (!trip) return null;
  const [blocked, me] = await Promise.all([
    blockedIds(viewerId),
    db.profile.findUnique({ where: { userId: viewerId }, select: { interests: true, languages: true } }),
  ]);
  const box = boundingBox(trip.lat, trip.lng, radius);

  const candidates = await db.partnerTrip.findMany({
    where: {
      active: true,
      userId: { notIn: [viewerId, ...blocked] },
      endDate: { gte: new Date(todayIso()) },
      startDate: { lte: trip.endDate },
      AND: [
        { endDate: { gte: trip.startDate } },
        trip.destinationId ? { destinationId: trip.destinationId } : { destinationText: { equals: trip.destinationText, mode: "insensitive" } },
      ],
      lat: { gte: box.minLat, lte: box.maxLat },
      ...(box.maxLng - box.minLng >= 360 ? {} : { lng: { gte: box.minLng, lte: box.maxLng } }),
      user: { profile: { ...completeProfile, ...(gender && { gender }) } },
    },
    include: { user: { select: { id: true, profile: true } } },
    take: 500,
  });

  // One card per traveler: their closest matching trip.
  const best = closestPerTraveller(trip, candidates, radius);
  const ids = best.map((b) => b.t.userId);
  if (!ids.length) return [];
  const today = new Date(todayIso());

  const stateFor = await requestStates(viewerId, ids);

  return best
    .slice(0, rules.maxMatches)
    .map(({ t, km }) => {
      const p = t.user.profile!;
      // The query only returns trips ending today or later that overlap ours, so there is always a shared day.
      const { start, end, days } = sharedDays(t, trip, today)!;
      return {
        userId: t.userId,
        name: p.displayName,
        age: p.dateOfBirth ? ageOn(p.dateOfBirth.toISOString()) : null,
        city: p.city ?? "",
        photoUrl: p.avatarKey ? publicUrl(p.avatarKey) : null,
        verified: p.verified,
        gender: p.gender,
        bio: p.bio,
        sharedInterests: p.interests.filter((i) => me?.interests.includes(i)),
        sharedLanguages: p.languages.filter((l) => me?.languages.includes(l)),
        interests: p.interests,
        languages: p.languages,
        destination: t.destinationText,
        overlap: { start: iso(start), end: iso(end) },
        togetherDays: days,
        distance: roughDistance(km),
        note: t.note,
        ...stateFor(t.userId),
      };
    });
}

type NearRow = { id: string; userId: string; destinationText: string; startDate: Date; endDate: Date; note: string | null; km: number; total: bigint };

/** Haversine in SQL, so the radius, sort and paging all run in the database. */
const haversine = (lat: number, lng: number) => Prisma.sql`2 * 6371 * asin(least(1, sqrt(power(sin(radians(t.lat - ${lat}) / 2), 2) + cos(radians(${lat})) * cos(radians(t.lat)) * power(sin(radians(t.lng - ${lng}) / 2), 2))))`;
const yearsAgo = (years: number, today: string) => { const d = new Date(today); d.setUTCFullYear(d.getUTCFullYear() - years); return iso(d); };

/** Active listings within `km` of a point, one per traveller (their nearest matching trip). Coordinates stay in SQL: cards carry a rounded distance only. */
export async function findNearby(viewerId: string, q: NearbyQuery): Promise<{ cards: MatchCard[]; total: number } | null> {
  if (!db) return null;
  const size = rules.nearby.pageSize;
  const today = todayIso();
  const [blocked, me] = await Promise.all([
    blockedIds(viewerId),
    db.profile.findUnique({ where: { userId: viewerId }, select: { interests: true, languages: true } }),
  ]);
  const box = boundingBox(q.lat, q.lng, q.km);
  const trip: Prisma.Sql[] = [];
  if (box.maxLng - box.minLng < 360) trip.push(Prisma.sql`t.lng BETWEEN ${box.minLng} AND ${box.maxLng}`);
  if (q.dest) trip.push(Prisma.sql`t."destinationText" ILIKE ${"%" + q.dest.replace(/[\\%_]/g, "\\$&") + "%"}`);
  if (q.when === "upcoming") trip.push(Prisma.sql`t."startDate" <= ${iso(new Date(Date.now() + 30 * 86_400_000))}::date`);
  if (q.when === "range") trip.push(Prisma.sql`t."startDate" <= ${q.to}::date AND t."endDate" >= ${q.from}::date`);
  const who: Prisma.Sql[] = [Prisma.sql`p.discoverable`, Prisma.sql`p.city IS NOT NULL`, Prisma.sql`p."dateOfBirth" IS NOT NULL`, Prisma.sql`p.gender IS NOT NULL`, Prisma.sql`p."displayName" <> 'Traveler'`];
  if (profileRules.partnerPhotoRequired) who.push(Prisma.sql`p."avatarKey" IS NOT NULL`);
  if (q.gender) who.push(Prisma.sql`p.gender = ${q.gender}::"Gender"`);
  if (q.minAge) who.push(Prisma.sql`p."dateOfBirth" <= ${yearsAgo(q.minAge, today)}::date`);
  if (q.maxAge) who.push(Prisma.sql`p."dateOfBirth" > ${yearsAgo(q.maxAge + 1, today)}::date`);
  if (q.interests.length) who.push(Prisma.sql`p.interests && ${q.interests}::text[]`);
  if (q.languages.length) who.push(Prisma.sql`p.languages && ${q.languages}::text[]`);
  const and = (parts: Prisma.Sql[]) => (parts.length ? Prisma.sql` AND ${Prisma.join(parts, " AND ")}` : Prisma.empty);
  const order = q.sort === "recent" ? Prisma.sql`"activeAt" DESC, km` : q.sort === "date" ? Prisma.sql`"startDate", km` : Prisma.sql`km, "userId"`;

  const rows = await db.$queryRaw<NearRow[]>(Prisma.sql`
    WITH near AS (
      SELECT t.id, t."userId", t."destinationText", t."startDate", t."endDate", t.note, ${haversine(q.lat, q.lng)} AS km
      FROM "PartnerTrip" t
      WHERE t.active AND t."endDate" >= ${today}::date AND t.lat BETWEEN ${box.minLat} AND ${box.maxLat}${and(trip)}
        AND NOT (t."userId" = ANY(${[viewerId, ...blocked]}::text[]))
    ), best AS (
      SELECT DISTINCT ON (n."userId") n.*, p."updatedAt" AS "activeAt"
      FROM near n JOIN "Profile" p ON p."userId" = n."userId"
      WHERE n.km <= ${q.km}${and(who)}
      ORDER BY n."userId", n.km
    )
    SELECT *, count(*) OVER() AS total FROM best ORDER BY ${order} LIMIT ${size} OFFSET ${(q.page - 1) * size}`);
  if (!rows.length) return { cards: [], total: 0 };

  const [profiles, stateFor] = await Promise.all([
    db.profile.findMany({ where: { userId: { in: rows.map((r) => r.userId) } } }),
    requestStates(viewerId, rows.map((r) => r.userId)),
  ]);
  const byId = new Map(profiles.map((p) => [p.userId, p]));
  const cards = rows.flatMap((r): MatchCard[] => {
    const p = byId.get(r.userId);
    if (!p) return [];
    return [{
      userId: r.userId, name: p.displayName, age: p.dateOfBirth ? ageOn(p.dateOfBirth.toISOString()) : null, city: p.city ?? "",
      photoUrl: p.avatarKey ? publicUrl(p.avatarKey) : null, verified: p.verified, gender: p.gender, bio: p.bio,
      sharedInterests: p.interests.filter((i) => me?.interests.includes(i)), sharedLanguages: p.languages.filter((l) => me?.languages.includes(l)),
      interests: p.interests, languages: p.languages, destination: r.destinationText,
      overlap: { start: iso(r.startDate), end: iso(r.endDate) }, togetherDays: null,
      distance: nearbyDistance(r.km), note: r.note, ...stateFor(r.userId),
    }];
  });
  return { cards, total: Number(rows[0].total) };
}

export type PersonCard = { userId: string; name: string; age: number | null; city: string; photoUrl: string | null; verified: boolean };

export function personCard(u: { id: string; profile: { displayName: string; dateOfBirth: Date | null; city: string | null; avatarKey: string | null; verified: boolean } | null }): PersonCard {
  const p = u.profile;
  return { userId: u.id, name: p?.displayName ?? "Traveler", age: p?.dateOfBirth ? ageOn(p.dateOfBirth.toISOString()) : null, city: p?.city ?? "", photoUrl: p?.avatarKey ? publicUrl(p.avatarKey) : null, verified: p?.verified ?? false };
}

export const personSelect = { id: true, profile: { select: { displayName: true, dateOfBirth: true, city: true, avatarKey: true, verified: true } } } as const;

export async function requestsFor(userId: string) {
  if (!db) return { incoming: [], sent: [], accepted: [], declined: [] };
  const blocked = await blockedIds(userId);
  const [incoming, sent, accepted, declined] = await Promise.all([
    db.partnerRequest.findMany({ where: { toId: userId, status: "pending", fromId: { notIn: blocked } }, orderBy: { createdAt: "desc" }, include: { from: { select: personSelect } } }),
    db.partnerRequest.findMany({ where: { fromId: userId, status: { in: ["pending", "declined"] }, toId: { notIn: blocked } }, orderBy: { createdAt: "desc" }, include: { to: { select: personSelect } } }),
    db.partnerRequest.findMany({
      where: { status: "accepted", OR: [{ fromId: userId, toId: { notIn: blocked } }, { toId: userId, fromId: { notIn: blocked } }] },
      orderBy: { respondedAt: "desc" },
      include: { from: { select: personSelect }, to: { select: personSelect }, conversation: { select: { id: true } } },
    }),
    // Only the ones this user declined: senders are never told they were declined.
    db.partnerRequest.findMany({ where: { toId: userId, status: "declined", fromId: { notIn: blocked } }, orderBy: { respondedAt: "desc" }, take: 30, include: { from: { select: personSelect } } }),
  ]);
  return {
    incoming: incoming.map((r) => ({ id: r.id, message: r.message, createdAt: r.createdAt.toISOString(), person: personCard(r.from) })),
    // A declined request shows as "Not available" to the sender. Nothing more is revealed.
    sent: sent.map((r) => ({ id: r.id, message: r.message, createdAt: r.createdAt.toISOString(), status: r.status === "declined" ? "unavailable" as const : "pending" as const, person: personCard(r.to) })),
    accepted: accepted.map((r) => ({ id: r.id, message: r.message, createdAt: (r.respondedAt ?? r.createdAt).toISOString(), conversationId: r.conversation?.id ?? null, person: personCard(r.fromId === userId ? r.to : r.from) })),
    declined: declined.map((r) => ({ id: r.id, message: r.message, createdAt: (r.respondedAt ?? r.createdAt).toISOString(), person: personCard(r.from) })),
  };
}

export type TripSummary = { destination: string; startDate: string; endDate: string };

/** Each traveler's next active trip (the one that starts soonest), to show next to their name. */
export async function nextTrips(userIds: string[]): Promise<Map<string, TripSummary>> {
  const out = new Map<string, TripSummary>();
  if (!db || userIds.length === 0) return out;
  const rows = await db.partnerTrip.findMany({
    where: { userId: { in: userIds }, active: true, endDate: { gte: new Date(todayIso()) } },
    orderBy: { startDate: "asc" },
    select: { userId: true, destinationText: true, startDate: true, endDate: true },
  });
  for (const t of rows) if (!out.has(t.userId)) out.set(t.userId, { destination: t.destinationText, startDate: iso(t.startDate), endDate: iso(t.endDate) });
  return out;
}

/** Badges for the Discover / Requests / Messages tabs. */
export async function hubCounts(userId: string): Promise<{ requests: number; unread: number }> {
  if (!db) return { requests: 0, unread: 0 };
  const blocked = await blockedIds(userId);
  const [requests, mine] = await Promise.all([
    db.partnerRequest.count({ where: { toId: userId, status: "pending", fromId: { notIn: blocked } } }),
    db.participant.findMany({ where: { userId }, select: { conversationId: true, lastReadAt: true } }),
  ]);
  const unread = await Promise.all(mine.map((p) => db!.message.count({
    where: { conversationId: p.conversationId, senderId: { not: userId, notIn: blocked }, kind: { not: "system" }, ...(p.lastReadAt && { createdAt: { gt: p.lastReadAt } }) },
  })));
  return { requests, unread: unread.reduce((a, b) => a + b, 0) };
}
