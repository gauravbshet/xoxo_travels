import "server-only";
import { db } from "@/lib/db";
import { removeObject, type Bucket } from "@/lib/storage";
import { reportError } from "@/lib/monitoring/server";
import { Prisma } from "@/generated/prisma/client";

/**
 * Handles a deleted Clerk account.
 * - No history: the row is deleted outright.
 * - History that others or the accounts depend on (bookings, chats, safety
 *   reports): the row stays but is stripped of anything that identifies the
 *   person. Bookings that took money keep their traveller details, because
 *   invoices and tax records need them; safety reports are kept as filed.
 * Safe to run twice: the second call finds no user with that Clerk ID.
 */
export async function deleteAccount(clerkId: string): Promise<"missing" | "deleted" | "anonymised"> {
  if (!db) return "missing";
  const files: { bucket: Bucket; key: string }[] = [];

  const outcome = await db.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { clerkId },
      select: { id: true, email: true, profile: { select: { avatarKey: true } }, verifications: { select: { documentKey: true } },
        _count: { select: { bookings: true, reviews: true, messages: true, participants: true, reportsMade: true, reportsGot: true } } },
    });
    if (!user) return "missing" as const;
    const id = user.id;

    if (user.profile?.avatarKey) files.push({ bucket: "public", key: user.profile.avatarKey });
    for (const v of user.verifications) if (v.documentKey) files.push({ bucket: "private", key: v.documentKey });
    await tx.waitlist.deleteMany({ where: { email: user.email } });

    if (Object.values(user._count).every((n) => n === 0)) {
      await tx.user.delete({ where: { id } }); // profile, trips, requests and blocks cascade
      return "deleted" as const;
    }

    const photos = await tx.message.findMany({ where: { senderId: id, imageKey: { not: null } }, select: { imageKey: true } });
    for (const m of photos) files.push({ bucket: "private", key: m.imageKey! });
    await tx.message.updateMany({ where: { senderId: id, kind: { not: "system" } }, data: { kind: "text", body: "Message removed", imageKey: null } });
    await tx.participant.deleteMany({ where: { userId: id } }); // the chat leaves the other person's list

    // A request that opened a chat is kept (the chat points to it), without its text.
    await tx.partnerRequest.deleteMany({ where: { OR: [{ fromId: id }, { toId: id }], conversation: { is: null } } });
    await tx.partnerRequest.updateMany({ where: { fromId: id }, data: { message: null } });

    await tx.review.deleteMany({ where: { userId: id } });
    await tx.partnerTrip.deleteMany({ where: { userId: id } });
    await tx.verification.deleteMany({ where: { userId: id } });
    await tx.block.deleteMany({ where: { OR: [{ blockerId: id }, { blockedId: id }] } });
    await tx.profile.deleteMany({ where: { userId: id } });

    // Bookings that never took money: close them and drop the traveller details.
    const unpaid = { userId: id, payments: { none: { status: { in: ["captured" as const, "refund_pending" as const, "refunded" as const] } } } };
    await tx.booking.updateMany({ where: { ...unpaid, status: "pending" }, data: { status: "cancelled" } });
    await tx.booking.updateMany({ where: unpaid, data: { travelerDetails: Prisma.DbNull } });

    await tx.user.update({ where: { id }, data: { clerkId: `deleted_${id}`, email: `deleted_${id}@placeholder.invalid`, phone: null, role: "user" } });
    return "anonymised" as const;
  });

  for (const f of files) {
    await removeObject(f.bucket, f.key).catch((e) => reportError(e, { tags: { area: "account-deletion" }, extra: { bucket: f.bucket, key: f.key } }));
  }
  return outcome;
}
