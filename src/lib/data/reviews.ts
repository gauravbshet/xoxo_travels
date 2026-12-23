import { cacheLife, cacheTag } from "next/cache";
import { TAGS } from "@/lib/cache-tags";
import { withDatabaseFallback } from "@/lib/db";
import { REVIEWS } from "../../../prisma/seed-data";
import { toReview } from "./mappers";

export type Review = {
  id: string;
  name: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  trip: string;
  tripHref: string;
  text: string;
  /** ISO month */
  travelled: string;
  verified: boolean;
};

export type TrustStat = { label: string; value: number; suffix?: string; decimals?: number };

export async function getFeaturedReviews(limit = 6): Promise<Review[]> {
  "use cache"; cacheLife("hours"); cacheTag(TAGS.reviews);
  return withDatabaseFallback(
    "featured reviews",
    async (client) => (await client.review.findMany({
      where: { approved: true, featured: true },
      include: { user: { select: { profile: { select: { displayName: true, city: true, verified: true } } } }, package: { select: { slug: true, title: true } }, booking: { select: { travelDate: true } } },
      orderBy: { createdAt: "desc" }, take: limit,
    })).map(toReview),
    () => REVIEWS.slice(0, limit),
  );
}

// Headline marketing figures (travelers, destinations, rating) are fixed business copy, not live aggregates.
const TRAVELERS = 3547;
const DESTINATIONS = 55;
const RATING = 4.9;

export async function getTrustStats(): Promise<TrustStat[]> {
  "use cache"; cacheLife("hours"); cacheTag(TAGS.reviews);
  const trips = await withDatabaseFallback(
    "group trips run",
    (client) => client.groupTrip.count({ where: { endDate: { lt: new Date() } } }),
    () => 650,
  );
  return [
    { label: "Happy travelers", value: TRAVELERS, suffix: "+" },
    { label: "Destinations covered", value: DESTINATIONS, suffix: "+" },
    { label: "Average rating", value: RATING, decimals: 1, suffix: "/5" },
    { label: "Group trips run", value: trips, suffix: "+" },
  ];
}

/** Every approved review, newest first (the public reviews page). */
export async function getApprovedReviews(limit = 60): Promise<Review[]> {
  "use cache"; cacheLife("hours"); cacheTag(TAGS.reviews);
  return withDatabaseFallback(
    "approved reviews",
    async (client) => (await client.review.findMany({
      where: { approved: true },
      include: { user: { select: { profile: { select: { displayName: true, city: true, verified: true } } } }, package: { select: { slug: true, title: true } }, booking: { select: { travelDate: true } } },
      orderBy: { createdAt: "desc" }, take: limit,
    })).map(toReview),
    () => REVIEWS.slice(0, limit),
  );
}
