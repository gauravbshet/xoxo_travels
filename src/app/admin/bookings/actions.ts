"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { assertAdmin } from "@/lib/auth/admin";
import { TAGS } from "@/lib/cache-tags";
import { RzpError, refundUpTo } from "@/lib/payments/razorpay";
import { addBookingNote as addNote } from "@/lib/payments/notes";
import { keptMarker, splitPayments } from "@/lib/payments/ledger";
import { sendEmail } from "@/lib/email/send";
import { refundShare } from "@/config/booking";
import { formatINR } from "@/lib/format";
import { reportError } from "@/lib/monitoring/server";
import { alertStaff } from "@/lib/email/staff";

const reference = z.string().regex(/^XO-[A-Z0-9]+$/);
type Result = { ok: true; refunded: number } | { ok: false; message: string };

function load(ref: string) {
  return db!.booking.findUnique({
    where: { reference: ref },
    select: { id: true, reference: true, status: true, total: true, travelDate: true, groupTripId: true, notes: true, travelerDetails: true,
      payments: { select: { id: true, razorpayPaymentId: true, amount: true, method: true, status: true, createdAt: true, refundAmount: true } } },
  });
}
type Loaded = NonNullable<Awaited<ReturnType<typeof load>>>;

/**
 * Cancels a live booking.
 * - "policy": the cancellation slab for today's date; "full": 100%; "none": 0%.
 * Only the payment that paid for the booking is handled here; any other money
 * held on it is "owed" and returned with refundOwedPayment().
 * The payment is claimed first, so a double click can't refund twice. If Razorpay's answer is lost, the payment stays "refund pending"
 * and completeRefund() finishes it by asking Razorpay what it already refunded.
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
  if (b.payments.some((p) => p.status === "refund_pending")) return { ok: false, message: "A refund on this booking is waiting for Razorpay. Use \"Complete refund\" on the booking page." };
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

/** Finishes a refund that was started but not confirmed. Checks Razorpay first, so it can't pay twice. */
export async function completeRefund(input: unknown): Promise<Result> {
  const admin = await assertAdmin();
  const parsed = z.object({ reference, paymentId: z.string().min(1) }).safeParse(input);
  if (!parsed.success || !db) return { ok: false, message: "Invalid request." };
  const b = await load(parsed.data.reference);
  const payment = b?.payments.find((p) => p.id === parsed.data.paymentId && p.status === "refund_pending");
  if (!b || !payment) return { ok: false, message: "No refund is waiting on that payment." };
  const amount = payment.refundAmount ?? payment.amount;
  const stamp = `${new Date().toISOString().slice(0, 10)} by ${admin.email}`;
  const sent = await sendRefund(b, payment, amount, stamp);
  if (!sent.ok) return sent;
  // Confirmed booking: it was a cancellation. Cancelled: it was money owed back, which closes the booking if it was the last.
  const cancelling = b.status === "confirmed";
  const closes = cancelling || (b.status === "cancelled" && !splitPayments(b).kept && b.payments.filter((p) => p.id !== payment.id && p.status === "captured").length === 0);
  await addNote(b.id, `Refunded ${formatINR(amount / 100)} ${stamp}. Refund id ${sent.refundId}.`, closes ? { status: "refunded" } : {});
  await notify(b, amount, b.status !== "pending");
  if (b.groupTripId) updateTag(TAGS.groupTrips);
  return { ok: true, refunded: amount / 100 };
}

async function sendRefund(b: Loaded, payment: Loaded["payments"][number], amount: number, stamp: string): Promise<{ ok: true; refundId: string } | { ok: false; message: string }> {
  // Claim the payment: a second click, or another admin, is turned away. A pending refund can be
  // retried once it has been quiet for a minute (the claim touches updatedAt).
  const quiet = new Date(Date.now() - 60_000);
  const claim = await db!.payment.updateMany({
    where: { id: payment.id, OR: [{ status: "captured" }, { status: "refund_pending", updatedAt: { lt: quiet } }] },
    data: { status: "refund_pending", refundAmount: amount },
  });
  if (claim.count === 0) return { ok: false, message: "A refund on this payment is already in progress. Wait a minute, then check the booking again." };
  try {
    let refundId: string;
    if (payment.method === "mock") {
      if (process.env.NODE_ENV === "production") throw new RzpError("Mock payments can't be refunded in production.", 400);
      refundId = `mock_rfnd_${Date.now()}`;
    } else {
      if (!payment.razorpayPaymentId) throw new RzpError("No Razorpay payment id on record.", 400);
      refundId = (await refundUpTo(payment.razorpayPaymentId, amount, { reference: b.reference })).id;
    }
    await db!.payment.update({ where: { id: payment.id }, data: { status: "refunded", refundId } });
    return { ok: true, refundId };
  } catch (e) {
    const m = e instanceof Error ? e.message : "Refund failed.";
    if (e instanceof RzpError && e.status >= 400 && e.status < 500) {
      // Razorpay said no, so no money moved: undo the claim.
      await db!.payment.update({ where: { id: payment.id }, data: { status: "captured", refundAmount: null } });
      await addNote(b.id, `Refund attempt failed ${stamp}: ${m.slice(0, 120)}`);
      return { ok: false, message: `Refund failed: ${m}. Nothing was refunded; you can try again.` };
    }
    // No answer (timeout, network, server error): the refund may or may not exist. Keep it pending; it is never sent blind again.
    await addNote(b.id, `Refund of ${formatINR(amount / 100)} not confirmed by Razorpay ${stamp}: ${m.slice(0, 120)}`);
    void reportError(e, { tags: { area: "payments", action: "refund-unconfirmed" }, extra: { reference: b.reference } });
    await alertStaff(`Refund not confirmed on ${b.reference}`, `A refund of ${formatINR(amount / 100)} was sent but Razorpay didn't confirm it. Open the booking and press "Complete refund".`, b.reference);
    return { ok: false, message: "Razorpay didn't confirm the refund. It is marked pending. After a minute, open the booking and press \"Complete refund\": it checks Razorpay first, so it can't pay twice." };
  }
}

async function notify(b: { reference: string; travelerDetails: unknown }, amountPaise: number, cancelled: boolean) {
  const email = (b.travelerDetails as { contact?: { email?: string; name?: string } } | null)?.contact;
  if (!email?.email) return;
  const refund = amountPaise > 0 ? `A refund of ${formatINR(amountPaise / 100)} is on its way. Banks usually take 5 to 7 working days.` : "No refund applies under our cancellation policy.";
  const text = `Hi ${email.name || "there"},\n\n${cancelled ? `Your booking ${b.reference} has been cancelled.` : `This is about an extra payment on booking ${b.reference}. Your booking itself is unchanged.`} ${refund}\n\nQuestions? Reply to this email with your reference.\n\nXOXO Travels`;
  await sendEmail({ to: email.email, subject: cancelled ? `Booking ${b.reference} cancelled` : `Refund for booking ${b.reference}`, text, html: `<p>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>")}</p>` })
    .catch((e) => reportError(e, { tags: { area: "email", kind: "cancellation" } }));
}
