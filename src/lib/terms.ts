import "server-only";
import { db } from "@/lib/db";
import { terms } from "@/config/terms";

/** ok: accepted the current version. updated: accepted an older one. new: never accepted. */
export type TermsState = "ok" | "updated" | "new";

export async function termsState(userId: string): Promise<TermsState> {
  const rows = await db!.termsAcceptance.findMany({ where: { userId }, select: { version: true } });
  if (rows.some((r) => r.version === terms.version)) return "ok";
  return rows.length ? "updated" : "new";
}

/** For server actions: a message to return when the user still has to accept, else null. */
export async function termsBlock(userId: string) {
  const s = await termsState(userId);
  if (s === "ok") return null;
  return s === "updated" ? "We've updated our Terms. Please review and accept them to continue." : "Please accept our Terms and Conditions to continue.";
}
