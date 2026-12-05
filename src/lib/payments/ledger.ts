/* Which captured payments we keep, and which we owe back. Worked out from the
   rows themselves, so admin screens, refunds and webhooks always agree.
   No imports: plain data in, plain data out. */

export type LedgerPayment = { id: string; status: string; amount: number; createdAt: Date };
export type LedgerBooking = { status: string; total: number; notes: string | null; payments: LedgerPayment[] };

/** Written to the booking notes when an admin cancels without a refund, naming the payment we keep. */
export const keptMarker = (paymentId: string) => `[kept:${paymentId}]`;

export function splitPayments<P extends LedgerPayment>(b: Omit<LedgerBooking, "payments"> & { payments: P[] }): { kept: P | null; owed: P[] } {
  const captured = b.payments.filter((p) => p.status === "captured").sort((x, y) => x.createdAt.getTime() - y.createdAt.getTime());
  const notes = b.notes ?? "";
  let kept: P | null = null;

  if (b.status === "confirmed" || b.status === "completed") {
    // One payment paid for this booking: the first that covers its total.
    kept = captured.find((p) => p.amount === b.total) ?? captured[0] ?? null;
  } else if (b.status === "cancelled") {
    // Money stays with us only when an admin chose "no refund".
    kept = captured.find((p) => notes.includes(keptMarker(p.id))) ?? null;
    // Bookings cancelled that way before the marker existed.
    if (!kept && !notes.includes("[kept:") && notes.includes("No refund (")) kept = captured.find((p) => p.amount === b.total) ?? null;
  }
  // Pending bookings never keep money. A refunded booking has had its own payment returned.
  return { kept, owed: captured.filter((p) => p !== kept) };
}
