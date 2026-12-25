/** What Razorpay returns for a payment (only the parts we use). */
export type RzpPayment = { id: string; status: string; amount: number; currency: string; order_id?: string | null; method?: string | null };

/**
 * Makes sure a payment is captured before we confirm a booking.
 * "authorized" means the bank approved but the money isn't ours yet, so we capture it here
 * instead of trusting the dashboard's capture setting. Anything else (failed, created) is not captured.
 */
export async function ensureCaptured(
  get: (id: string) => Promise<RzpPayment>,
  capture: (p: RzpPayment) => Promise<RzpPayment>,
  paymentId: string,
): Promise<RzpPayment | null> {
  let p = await get(paymentId);
  if (p.status === "authorized") {
    // Auto-capture may land between our read and our capture; if so, capture fails and the re-read shows "captured".
    p = await capture(p).catch(() => get(paymentId));
  }
  return p.status === "captured" ? p : null;
}
