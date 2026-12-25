/** A refund Razorpay already holds for a payment (only the parts we use). */
export type ExistingRefund = { id: string; amount: number; status: string };

/**
 * Decides what to send, given what Razorpay already has. This is what makes a retry safe:
 * if an earlier attempt went through but its reply was lost, the refund is already there and we send nothing.
 * Failed refunds don't count: that money never left.
 */
export function planRefund(existing: ExistingRefund[], target: number): { action: "done"; refundId: string } | { action: "send"; amount: number } {
  const live = existing.filter((r) => r.status !== "failed");
  const remaining = target - live.reduce((sum, r) => sum + r.amount, 0);
  return remaining > 0 ? { action: "send", amount: remaining } : { action: "done", refundId: live[0].id };
}
