"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { formatINR } from "@/lib/format";
import { refundOwedPayment } from "@/app/admin/bookings/actions";

/** One full-refund button per payment we shouldn't be holding. */
export function OwedRefunds({ reference, payments }: { reference: string; payments: { id: string; order: string; amount: number }[] }) {
  const router = useRouter();
  const [msg, setMsg] = React.useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = React.useTransition();

  const go = (id: string, amount: number) => start(async () => {
    if (!window.confirm(`Refund ${formatINR(amount)} on ${reference}? This can't be undone.`)) return;
    const r = await refundOwedPayment({ reference, paymentId: id });
    if (r.ok) { setMsg({ ok: true, text: `Done. Refunded ${formatINR(r.refunded)}.` }); router.refresh(); }
    else setMsg({ ok: false, text: r.message });
  });

  return (
    <div className="space-y-3 text-sm">
      <p className="font-semibold text-coral-700">Money is held here that should go back to the traveller.</p>
      <ul className="space-y-2">
        {payments.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-ink-soft">{p.order}</span>
            <Button variant="outline" size="sm" className="text-coral-700" onClick={() => go(p.id, p.amount)} disabled={pending}>
              {pending ? "Working..." : `Refund ${formatINR(p.amount)}`}
            </Button>
          </li>
        ))}
      </ul>
      {msg && <p role={msg.ok ? "status" : "alert"} className={msg.ok ? "font-semibold text-leaf-700" : "font-semibold text-coral-700"}>{msg.text}</p>}
    </div>
  );
}
