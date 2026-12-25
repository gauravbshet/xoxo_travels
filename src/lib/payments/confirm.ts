import "server-only";
import { revalidateTag } from "next/cache";
import { after } from "next/server";
import { TAGS } from "@/lib/cache-tags";
import { db } from "@/lib/db";
import { takenSeats } from "@/lib/checkout";
import { sendBookingConfirmation } from "@/lib/email/booking-confirmed";
import { ensureInvoiceNumber } from "@/lib/invoice";
import { lockBooking, lockGroupTrip } from "@/lib/payments/locks";
import { splitPayments } from "@/lib/payments/ledger";
import type { Prisma } from "@/generated/prisma/client";
import { reportError } from "@/lib/monitoring/server";
import { alertStaff } from "@/lib/email/staff";

export type ConfirmResult =
  | { status: "confirmed" | "already-confirmed"; reference: string }
  | { status: "seats-gone" | "needs-refund" | "duplicate-payment" | "price-changed"; reference: string }
  | { status: "unknown-order" | "amount-mismatch" | "already-refunded" };

/**
 * Marks a payment captured and its booking confirmed. Called by the checkout
 * handler (after signature check), the webhook, and the dev mock. Idempotent:
 * the second caller gets "already-confirmed". The booking row is locked first,
 * so a webhook and a browser arriving together run one after the other.
 *
 * Group trips: seats are re-checked under a row lock. If the hold expired and
 * the seats went to someone else, the booking is cancelled and flagged for a
 * refund instead of overselling.
 *
 * Money guards: a payment only confirms a booking when it covers the booking's
 * current total (a pending booking can be re-priced after an order was opened),
 * and only one payment can confirm a booking. Anything else is recorded as
 * captured and flagged for a refund, never silently accepted.
 */
export async function markPaid(input: {
  orderId: string;
  paymentId: string;
  signature?: string | null;
  method?: string | null;
  /** Paise, from the webhook payload. Checked against what we charged. */
  amount?: number;
  raw?: Prisma.InputJsonValue;
}): Promise<ConfirmResult> {
  if (!db) throw new Error("Payments need DATABASE_URL.");

  let bookingId: string | null = null;
  let seatsChanged = false;
  const result: ConfirmResult = await db.$transaction(async (tx) => {
    // Lock first, then read: everything read below stays true until we commit.
    // Trip before booking, the same order checkout uses, so the two can't deadlock.
    const target = await tx.payment.findUnique({ where: { razorpayOrderId: input.orderId }, select: { bookingId: true, booking: { select: { groupTripId: true } } } });
    if (!target) return { status: "unknown-order" as const };
    if (target.booking.groupTripId) await lockGroupTrip(tx, target.booking.groupTripId);
    await lockBooking(tx, target.bookingId);

    const payment = await tx.payment.findUnique({
      where: { razorpayOrderId: input.orderId },
      include: { booking: { select: { id: true, reference: true, status: true, total: true, notes: true, groupTripId: true, travelers: true, offerId: true, travelerDetails: true,
        payments: { select: { id: true, status: true, amount: true, createdAt: true } } } } },
    });
    if (!payment) return { status: "unknown-order" as const };
    const b = payment.booking;
    bookingId = b.id;

    if (input.amount !== undefined && input.amount !== payment.amount) {
      void reportError(new Error(`Amount mismatch on ${input.orderId}: got ${input.amount}, expected ${payment.amount}`), { tags: { area: "payments" } });
      return { status: "amount-mismatch" as const };
    }
    // A webhook retry must never turn a refunded payment back into a captured one.
    if (payment.status === "refunded" || payment.status === "refund_pending") return { status: "already-refunded" as const };
    if (payment.status === "captured" && b.status === "confirmed") {
      const extra = splitPayments(b).owed.some((p) => p.id === payment.id);
      return { status: extra ? ("duplicate-payment" as const) : ("already-confirmed" as const), reference: b.reference };
    }

    const capture = {
      status: "captured" as const,
      razorpayPaymentId: input.paymentId,
      ...(input.signature && { razorpaySignature: input.signature }),
      ...(input.method && { method: input.method }),
      ...(input.raw !== undefined && { rawWebhook: input.raw }),
    };

    // Retries (webhook after the browser handler) of a flagged payment shouldn't report it again.
    const firstCapture = payment.status !== "captured";
    const flag = async (message: string) => {
      await tx.payment.update({ where: { id: payment.id }, data: capture });
      if (firstCapture) {
        void reportError(new Error(message), { tags: { area: "payments", action: "refund-due" }, extra: { orderId: input.orderId, amount: payment.amount } });
        after(() => alertStaff(`Refund due on ${b.reference}`, message, b.reference));
      }
    };

    // Paid for a booking that is no longer pending (cancelled meanwhile): keep the money record, flag it.
    if (b.status !== "pending" && b.status !== "confirmed") {
      await flag(`${b.reference} paid while ${b.status}; refund due`);
      return { status: "needs-refund" as const, reference: b.reference };
    }

    // Already confirmed by another payment (a second order paid in another tab): refund this one.
    if (b.status === "confirmed") {
      await flag(`${b.reference} paid twice (order ${input.orderId}); refund the duplicate`);
      return { status: "duplicate-payment" as const, reference: b.reference };
    }

    // The order was opened before the booking was re-priced (travelers or coupon changed).
    // Don't confirm on a stale amount: the booking stays pending and this payment is refunded.
    if (payment.amount !== b.total) {
      await flag(`${b.reference} paid ${payment.amount} but the booking total is ${b.total}; refund due`);
      return { status: "price-changed" as const, reference: b.reference };
    }

    if (b.groupTripId && b.status === "pending") {
      const trip = await tx.groupTrip.findUniqueOrThrow({ where: { id: b.groupTripId }, select: { seatsTotal: true } });
      const taken = await takenSeats(tx, b.groupTripId, b.id);
      if (taken + b.travelers > trip.seatsTotal) {
        await tx.payment.update({ where: { id: payment.id }, data: capture });
        await tx.booking.update({ where: { id: b.id }, data: { status: "cancelled", notes: "Paid after the seat hold expired and the seats were taken. Full refund due." } });
        void reportError(new Error(`${b.reference} paid but seats are gone; refund due`), { tags: { area: "payments", action: "refund-due" } });
        after(() => alertStaff(`Refund due on ${b.reference}`, `${b.reference} was paid after its seat hold expired and the seats were taken. Full refund due.`, b.reference));
        return { status: "seats-gone" as const, reference: b.reference };
      }
    }

    await tx.payment.update({ where: { id: payment.id }, data: capture });
    // Extra-help requests count only from here on: copy the checkout choices onto the paid booking.
    const chosen = (b.travelerDetails as { services?: Partial<Record<"visa" | "esim" | "flights", boolean>> } | null)?.services ?? {};
    await tx.booking.update({
      where: { id: b.id },
      data: { status: "confirmed", visaAssistance: chosen.visa === true, esimRequired: chosen.esim === true, flightAssistance: chosen.flights === true },
    });
    if (b.offerId) await tx.offer.update({ where: { id: b.offerId }, data: { usedCount: { increment: 1 } } });
    if (b.groupTripId) seatsChanged = true;
    return { status: "confirmed" as const, reference: b.reference };
  });

  // Seat counts on public trip pages are cached; refresh them in the background.
  if (seatsChanged) revalidateTag(TAGS.groupTrips, "max");
  // Email after commit. Idempotent, so "already-confirmed" also retries a send that failed earlier.
  if (bookingId && (result.status === "confirmed" || result.status === "already-confirmed")) {
    // GST invoice number first, so the confirmation email can link to the invoice.
    await ensureInvoiceNumber(bookingId).catch((e) => reportError(e, { tags: { area: "invoice" }, extra: { bookingId } }));
    // After the response, so a slow email service never delays the customer's confirmation.
    after(() => sendBookingConfirmation(bookingId!).catch((e) => reportError(e, { tags: { area: "email", kind: "booking-confirmation" }, extra: { bookingId } })));
  }
  return result;
}

/** Records a failed attempt. The booking stays pending so the traveler can retry. */
export async function markFailed(orderId: string, raw?: Prisma.InputJsonValue) {
  if (!db) throw new Error("Payments need DATABASE_URL.");
  await db.payment.updateMany({
    where: { razorpayOrderId: orderId, status: { notIn: ["captured", "refund_pending", "refunded"] } },
    data: { status: "failed", ...(raw !== undefined && { rawWebhook: raw }) },
  });
}
