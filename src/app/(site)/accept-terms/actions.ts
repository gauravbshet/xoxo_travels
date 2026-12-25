"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/current-user";
import { terms } from "@/config/terms";

/** Records that this user accepted the current Terms version. The version comes from our config, never from trust in the browser. */
export async function acceptTerms(input: unknown): Promise<{ ok: true } | { ok: false; message: string }> {
  const parsed = z.object({ version: z.literal(terms.version), agree: z.literal(true) }).safeParse(input);
  if (!parsed.success) return { ok: false, message: "Tick the box to accept. If you just saw an update, reload the page first." };
  if (!db) return { ok: false, message: "The database isn't connected. Try again in a minute." };
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: "Sign in to continue." };
  const userId_version = { userId: user.id, version: terms.version };
  await db.termsAcceptance.upsert({ where: { userId_version }, create: userId_version, update: {} });
  return { ok: true };
}
