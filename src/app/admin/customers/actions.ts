"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { assertAdmin } from "@/lib/auth/admin";
import { removeObject } from "@/lib/storage";

/** Admin switch for a traveler's Find a Partner visibility. */
export async function setDiscoverableAdmin(input: unknown): Promise<{ ok: true } | { ok: false; message: string }> {
  await assertAdmin();
  const parsed = z.object({ userId: z.string().min(1), on: z.boolean() }).safeParse(input);
  if (!parsed.success || !db) return { ok: false, message: "Invalid request." };
  const r = await db.profile.updateMany({ where: { userId: parsed.data.userId }, data: { discoverable: parsed.data.on } });
  return r.count ? { ok: true } : { ok: false, message: "This user has no profile yet." };
}

/** Admin removal of a profile photo that breaks the photo rules. */
export async function removePhotoAdmin(userId: unknown): Promise<{ ok: true } | { ok: false; message: string }> {
  await assertAdmin();
  if (typeof userId !== "string" || !db) return { ok: false, message: "Invalid request." };
  const p = await db.profile.findUnique({ where: { userId }, select: { avatarKey: true } });
  if (!p?.avatarKey) return { ok: false, message: "This user has no photo." };
  // File first: its link is public, so never report success while it can still be opened.
  try {
    await removeObject("public", p.avatarKey);
  } catch (e) {
    console.error("[storage] photo not deleted by admin:", e);
    return { ok: false, message: "The photo file couldn't be deleted. Try again." };
  }
  await db.profile.updateMany({ where: { userId, avatarKey: p.avatarKey }, data: { avatarKey: null } });
  return { ok: true };
}
