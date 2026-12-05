"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

/** Coupon code chip that copies itself. Inherits the ticket's text colour. */
export function CouponCode({ code }: { code: string }) {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle");
  const timer = React.useRef(0);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setState("copied"); } catch { setState("failed"); }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button type="button" onClick={copy} aria-label={`Copy code ${code}`}
      className="inline-flex h-10 items-center gap-2 rounded-lg border-2 border-dashed border-current/50 bg-white/15 px-3 font-mono text-[13px] font-bold tracking-wider transition-colors hover:bg-white/25 active:scale-95">
      {code}
      {state === "copied" ? <Check className="size-4" strokeWidth={3} /> : <Copy className="size-3.5" />}
      <span className="sr-only" aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed, select the code instead" : ""}</span>
    </button>
  );
}
