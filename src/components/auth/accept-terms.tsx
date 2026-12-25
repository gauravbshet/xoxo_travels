"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { acceptTerms } from "@/app/(site)/accept-terms/actions";
import { terms } from "@/config/terms";

export function AcceptTerms({ next, updated }: { next: string; updated: boolean }) {
  const router = useRouter();
  const [agree, setAgree] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree || busy) return;
    setBusy(true); setError("");
    try {
      const r = await acceptTerms({ version: terms.version, agree });
      if (r.ok) return router.replace(next); // stay disabled while the page changes
      setError(r.message);
    } catch {
      setError("Something went wrong. Check your connection and try again.");
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md rounded-xl border border-line/70 bg-paper p-6 shadow-card sm:p-8">
      <h1 className="text-2xl">{updated ? "We've updated our Terms" : "Accept our Terms to continue"}</h1>
      <p className="mt-2 text-ink-soft">
        {updated ? "Please review the changes and accept them again to keep booking, paying and using Find a Partner." : "Before you book, pay or use Find a Partner, please read and accept our Terms and Conditions."}
      </p>
      <p className="mt-2 text-sm text-ink-mute">Last updated {terms.updated}.</p>
      <p className="mt-4 text-sm">
        <Link href="/policies/terms" target="_blank" rel="noopener" className="font-semibold text-sky-700 underline">Read the Terms</Link>
        {" · "}
        <Link href="/policies/privacy" target="_blank" rel="noopener" className="font-semibold text-sky-700 underline">Privacy Policy</Link>
      </p>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-ink">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} aria-describedby={error ? "terms-error" : undefined} className="mt-0.5 size-5 shrink-0 accent-sky-600" />
        <span>I have read and agree to the Terms and Conditions and the Privacy Policy.</span>
      </label>
      {error && <p id="terms-error" role="alert" className="mt-4 rounded-md bg-coral-50 px-3 py-2 text-sm font-semibold text-coral-700">{error}</p>}
      <Button type="submit" size="lg" className="mt-5 w-full" disabled={!agree || busy}>{busy ? "Saving..." : "Accept and continue"}</Button>
      <Button href="/" variant="outline" className="mt-3 w-full">Not now</Button>
    </form>
  );
}
