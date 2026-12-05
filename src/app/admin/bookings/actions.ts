"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { assertAdmin } from "@/lib/auth/admin";
import { TAGS } from "@/lib/cache-tags";
import { createRefund } from "@/lib/payments/razorpay";
import { keptMarker, splitPayments } from "@/lib/payments/ledger";
import { lockBooking } from "@/lib/payments/locks";
import type { Prisma } from "@/generated/prisma/client";
import { sendEmail } from "@/lib/email/send";
import { refundShare } from "@/config/booking";
import { formatINR } from "@/lib/format";
import { reportError } from "@/lib/monitoring/server";

const reference = z.string().regex(/^XO-[A-Z0-9]+$/);
type Result = { ok: true; refunded: number } | { ok: false; message: string };

function load(ref: string) {
  return db!.booking.findUnique({
    where: { reference: ref },
    select: { id: true, reference: true, status: true, total: true, travelDate: true, groupTripId: true, notes: true, travelerDetails: true,
      payments: { select: { id: true, razorpayPaymentId: true, amount: true, method: true, status: true, createdAt: true } } },
  });
}
type Loaded = NonNullable<Awaited<ReturnType<typeof load>>>;

/**
 * Cancels a live booking.
 * - "policy": the cancellation slab for today's date; "full": 100%; "none": 0%.
 * Only the payment that paid for the booking is handled here; any other money
 * held on it is "owed" and returned with refundOwedPayment().
 * The payment is claimed first, so a double click can't refund twice; if Razorpay fails, the claim is undone.
 */
export async function cancelBooking(input: unknown): Promise<Result> {
  const admin = await assertAdmin();
  const parsed = z.object({ reference, mode: z.enum(["policy", "full", "none"]) }).safeParse(input);
  if (!parsed.success || !db) return { ok: false, message: "Invalid request." };
  const b = await load(parsed.data.reference);
  if (!b) return { ok: false, message: "Booking not found." };
  const today = new Date().toISOString().slice(0, 10);
  const stamp = `${today} by ${admin.email}`;

  // Unpaid: just cancel. Money held on it (a payment at an old price) stays owed.
  if (b.status === "pending") {
    const r = await addNote(b.id, `Cancelled (unpaid) ${stamp}.`, { status: "cancelled" }, { status: "pending" });
    if (!r.count) return { ok: false, message: "This booking just changed. Reload and check it again." };
    if (b.groupTripId) updateTag(TAGS.groupTrips);
    return { ok: true, refunded: 0 };
  }
  const payment = b.status === "confirmed" ? splitPayments(b).kept : null;
  if (!payment) return { ok: false, message: "Nothing to cancel on this booking." };

  const daysBefore = b.travelDate ? Math.floor((b.travelDate.getTime() - new Date(today).getTime()) / 86_400_000) : 0;
  const policy = refundShare(daysBefore);
  const share = parsed.data.mode === "full" ? 1 : parsed.data.mode === "none" ? 0 : policy.share;
  const amount = Math.min(payment.amount, Math.round(payment.amount * share)); // paise

  if (amount === 0) {
    const why = parsed.data.mode === "none" ? "admin choice" : policy.label;
    const r = await addNote(b.id, `Cancelled ${stamp}. No refund (${why}). ${keptMarker(payment.id)}`, { status: "cancelled" }, { status: "confirmed" });
    if (!r.count) return { ok: false, message: "This booking just changed. Reload and check it again." };
    await notify(b, 0, true);
    if (b.groupTripId) updateTag(TAGS.groupTrips);
    return { ok: true, refunded: 0 };
  }

  const sent = await sendRefund(b, payment, amount, stamp);
  if (!sent.ok) return sent;
  await addNote(b.id, `Refunded ${formatINR(amount / 100)} (${Math.round(share * 100)}%) ${stamp}. Refund id ${sent.refundId}.`, { status: "refunded" });
  await notify(b, amount, true);
  if (b.groupTripId) updateTag(TAGS.groupTrips);
  return { ok: true, refunded: amount / 100 };
}

/**
 * Returns, in full, one payment we shouldn't be holding: seats gone, paid after
 * cancellation, paid twice, or paid at an old price. A confirmed or pending
 * booking is left exactly as it is.
 */
export async function refundOwedPayment(input: unknown): Promise<Result> {
  const admin = await assertAdmin();
  const parsed = z.object({ reference, paymentId: z.string().min(1) }).safeParse(input);
  if (!parsed.success || !db) return { ok: false, message: "Invalid request." };
  const b = await load(parsed.data.reference);
  if (!b) return { ok: false, message: "Booking not found." };
  const { kept, owed } = splitPayments(b);
  const payment = owed.find((p) => p.id === parsed.data.paymentId);
  if (!payment) return { ok: false, message: "No refund is owed on that payment." };

  const stamp = `${new Date().toISOString().slice(0, 10)} by ${admin.email}`;
  const sent = await sendRefund(b, payment, payment.amount, stamp);
  if (!sent.ok) return sent;
  const closesBooking = b.status === "cancelled" && !kept && owed.length === 1;
  await addNote(b.id, `Refunded ${formatINR(payment.amount / 100)} owed to the traveller ${stamp}. Refund id ${sent.refundId}.`, closesBooking ? { status: "refunded" } : {});
  await notify(b, payment.amount, b.status === "cancelled");
  return { ok: true, refunded: payment.amount / 100 };
}

async function sendRefund(b: Loaded, payment: Loaded["payments"][number], amount: number, stamp: string): Promise<{ ok: true; refundId: string } | { ok: false; message: string }> {
  // Claim the payment so a second click can't refund it again.
  const claim = await db!.payment.updateMany({ where: { id: payment.id, status: "captured" }, data: { status: "refunded" } });
  if (claim.count === 0) return { ok: false, message: "This payment is already being refunded." };
  try {
    if (payment.method === "mock") {
      if (process.env.NODE_ENV === "production") throw new Error("Mock payments can't be refunded in production.");
      return { ok: true, refundId: `mock_rfnd_${Date.now()}` };
    }
    if (!payment.razorpayPaymentId) throw new Error("No Razorpay payment id on record.");
    return { ok: true, refundId: (await createRefund(payment.razorpayPaymentId, amount, { reference: b.reference })).id };
  } catch (e) {
    await db!.payment.update({ where: { id: payment.id }, data: { status: "captured" } });
    const m = e instanceof Error ? e.message : "Refund failed.";
    await addNote(b.id, `Refund attempt failed ${stamp}: ${m.slice(0, 120)}`);
    return { ok: false, message: `Refund failed: ${m}. Nothing was refunded; you can try again.` };
  }
}

const append = (notes: string | null, line: string) => (notes ? `${notes}\n${line}` : line);

/** Adds a line to the booking notes, and applies `data` if the booking still matches `where`.
 *  Notes are re-read under a row lock: they hold the [kept:] marker, so a stale copy must never overwrite them. */
function addNote(id: string, line: string, data: Prisma.BookingUpdateManyMutationInput = {}, where: Prisma.BookingWhereInput = {}) {
  return db!.$transaction(async (tx) => {
    await lockBooking(tx, id);
    const cur = await tx.booking.findUnique({ where: { id }, select: { notes: true } });
    return tx.booking.updateMany({ where: { ...where, id }, data: { ...data, notes: append(cur?.notes ?? null, line) } });
  });
}

async function notify(b: { reference: string; travelerDetails: unknown }, amountPaise: number, cancelled: boolean) {
  const email = (b.travelerDetails as { contact?: { email?: string; name?: string } } | null)?.contact;
  if (!email?.email) return;
  const refund = amountPaise > 0 ? `A refund of ${formatINR(amountPaise / 100)} is on its way. Banks usually take 5 to 7 working days.` : "No refund applies under our cancellation policy.";
  const text = `Hi ${email.name || "there"},\n\n${cancelled ? `Your booking ${b.reference} has been cancelled.` : `This is about an extra payment on booking ${b.reference}. Your booking itself is unchanged.`} ${refund}\n\nQuestions? Reply to this email with your reference.\n\nXOXO Travels`;
  await sendEmail({ to: email.email, subject: cancelled ? `Booking ${b.reference} cancelled` : `Refund for booking ${b.reference}`, text, html: `<p>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>")}</p>` })
    .catch((e) => reportError(e, { tags: { area: "email", kind: "cancellation" } }));
}
