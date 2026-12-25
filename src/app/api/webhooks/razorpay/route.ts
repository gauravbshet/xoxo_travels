import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyWebhookSignature, webhookSecret } from "@/lib/payments/razorpay";
import { markFailed, markPaid } from "@/lib/payments/confirm";
import { addBookingNote } from "@/lib/payments/notes";
import { reportError } from "@/lib/monitoring/server";
import { alertStaff } from "@/lib/email/staff";
import type { Prisma } from "@/generated/prisma/client";

/**
 * Razorpay → backup confirmation, for payments where the browser closed before
 * the checkout handler ran. Dashboard → Webhooks → https://<domain>/api/webhooks/razorpay,
 * events payment.captured, order.paid, payment.failed, refund.failed. Safe to receive twice.
 */
const paymentEntity = z.object({ id: z.string(), order_id: z.string().nullable().optional(), amount: z.number().int(), method: z.string().nullish() });
const eventSchema = z.object({
  event: z.string(),
  payload: z.object({ payment: z.object({ entity: paymentEntity }).optional() }).passthrough(),
});

/** Razorpay couldn't pay a refund out. We only flag it: changing money state from a notification could turn a partial refund into a full one. */
async function refundFailed(payload: Record<string, unknown>) {
  const r = z.object({ refund: z.object({ entity: z.object({ id: z.string(), payment_id: z.string(), amount: z.number() }) }) }).safeParse(payload);
  if (!r.success) return NextResponse.json({ ok: true, ignored: true });
  const { id, payment_id, amount } = r.data.refund.entity;
  const p = await db!.payment.findUnique({ where: { razorpayPaymentId: payment_id }, select: { booking: { select: { id: true, reference: true } } } });
  if (!p) return NextResponse.json({ ok: true, ignored: true });
  await addBookingNote(p.booking.id, `Razorpay reported refund ${id} (${amount / 100} INR) FAILED. Check the Razorpay dashboard and refund the traveller by hand.`);
  void reportError(new Error(`Refund ${id} failed for ${p.booking.reference}`), { tags: { area: "payments", action: "refund-failed" } });
  await alertStaff(`Refund FAILED on ${p.booking.reference}`, `Razorpay could not pay out refund ${id} (${amount / 100} INR). Check the Razorpay dashboard and refund the traveller by hand.`, p.booking.reference);
  return NextResponse.json({ ok: true });
}

export async function POST(req: Request) {
  if (!webhookSecret()) return NextResponse.json({ error: "RAZORPAY_WEBHOOK_SECRET not set" }, { status: 500 });
  if (!db) return NextResponse.json({ error: "Database not configured" }, { status: 500 });

  const signature = req.headers.get("x-razorpay-signature");
  const body = await req.text();
  if (!signature || !verifyWebhookSignature(body, signature)) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });

  let json: unknown;
  try { json = JSON.parse(body); } catch { return NextResponse.json({ error: "Malformed body" }, { status: 400 }); }
  const parsed = eventSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ ok: true, ignored: true });

  const { event, payload } = parsed.data;
  if (event === "refund.failed") return refundFailed(payload);
  const p = payload.payment?.entity;
  if (!p?.order_id) return NextResponse.json({ ok: true, ignored: true });
  const raw = json as Prisma.InputJsonValue;

  if (event === "payment.captured" || event === "order.paid") {
    const r = await markPaid({ orderId: p.order_id, paymentId: p.id, method: p.method ?? null, amount: p.amount, raw });
    // Unknown orders get 200 so Razorpay stops retrying something we'll never match; it's logged.
    if (r.status === "unknown-order") console.warn(`[payments] webhook for unknown order ${p.order_id}`);
    return NextResponse.json({ ok: true, status: r.status });
  }
  if (event === "payment.failed") {
    await markFailed(p.order_id, raw);
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: true, ignored: true });
}
