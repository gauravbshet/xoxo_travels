import "server-only";
import type { Prisma } from "@/generated/prisma/client";

/* Row locks, held until the surrounding transaction ends. Take the trip lock
   before the booking lock wherever both are needed. */

export const lockGroupTrip = (tx: Prisma.TransactionClient, id: string) => tx.$queryRaw`SELECT id FROM "GroupTrip" WHERE id = ${id} FOR UPDATE`;
export const lockBooking = (tx: Prisma.TransactionClient, id: string) => tx.$queryRaw`SELECT id FROM "Booking" WHERE id = ${id} FOR UPDATE`;
