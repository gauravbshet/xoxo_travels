import "server-only";
import { db } from "@/lib/db";
import { lockBooking } from "@/lib/payments/locks";
import type { Prisma } from "@/generated/prisma/client";

/** Adds a line to the booking notes, and applies `data` if the booking still matches `where`.
 *  Notes are re-read under a row lock: they hold the [kept:] marker, so a stale copy must never overwrite them. */
export function addBookingNote(id: string, line: string, data: Prisma.BookingUpdateManyMutationInput = {}, where: Prisma.BookingWhereInput = {}) {
  return db!.$transaction(async (tx) => {
    await lockBooking(tx, id);
    const cur = await tx.booking.findUnique({ where: { id }, select: { notes: true } });
    return tx.booking.updateMany({ where: { ...where, id }, data: { ...data, notes: cur?.notes ? `${cur.notes}\n${line}` : line } });
  });
}
