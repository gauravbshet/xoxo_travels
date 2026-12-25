-- A refund that was started but Razorpay hasn't confirmed. Retrying checks Razorpay first, so it can't pay twice.
ALTER TYPE "PaymentStatus" ADD VALUE 'refund_pending';

-- AlterTable
ALTER TABLE "Payment" ADD COLUMN "refundId" TEXT,
ADD COLUMN "refundAmount" INTEGER;
