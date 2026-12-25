import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui";
import { AcceptTerms } from "@/components/auth/accept-terms";
import { AuthSetupNotice } from "@/components/auth/auth-setup-notice";
import { clerkEnabled } from "@/lib/auth/config";
import { getCurrentUser } from "@/lib/auth/current-user";
import { acceptPath, safeNext } from "@/config/terms";
import { termsState } from "@/lib/terms";

export const metadata: Metadata = { title: "Accept our Terms", robots: { index: false } };

export default function AcceptTermsPage({ searchParams }: PageProps<"/accept-terms">) {
  return (
    <div className="container-x py-10 sm:py-16">
      {clerkEnabled
        ? <Suspense fallback={<Skeleton className="mx-auto h-80 max-w-md rounded-xl" />}><Content searchParams={searchParams} /></Suspense>
        : <div className="flex justify-center"><AuthSetupNotice /></div>}
    </div>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/accept-terms">["searchParams"] }) {
  await connection();
  const sp = await searchParams;
  const next = safeNext(Array.isArray(sp.next) ? sp.next[0] : sp.next);
  const user = await getCurrentUser();
  // The proxy already sends signed-out visitors to sign in; this covers a missing session or database.
  if (!user) redirect(`/sign-in?redirect_url=${encodeURIComponent(acceptPath(next))}`);
  const state = await termsState(user.id);
  if (state === "ok") redirect(next);
  return <AcceptTerms next={next} updated={state === "updated"} />;
}
