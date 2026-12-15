"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, ChevronRight, Menu, UserRound, X, Phone } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";
import { drawerNav } from "@/config/site-nav";
import { authPaths } from "@/lib/auth/config";
import { useSignedIn } from "@/components/auth/auth-buttons";
import { Wordmark } from "@/components/brand/wordmark";

const iconBtn = "grid size-11 place-items-center rounded-full text-xo-navy transition-colors hover:bg-xo-bg active:scale-95";

/** Compact app-style header below 1024px: logo, trip updates, profile, menu. */
export function MobileNavbar({ scrolled }: { scrolled: boolean }) {
  const signedIn = useSignedIn();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className={cn("border-b bg-white transition-shadow duration-base lg:hidden", scrolled ? "border-transparent shadow-tile" : "border-xo-line")}>
      <div className="flex h-14 items-center justify-between gap-2 pl-4 pr-1.5 sm:h-16 sm:px-6">
        <Wordmark />
        <div className="flex items-center">
          {/* Booking updates live on the bookings page; there is no separate inbox yet. */}
          <Link href="/account/bookings" aria-label="Trip updates" className={iconBtn}><Bell className="size-[22px]" strokeWidth={2} /></Link>
          <Link href={signedIn ? authPaths.afterSignIn : authPaths.signIn} aria-label={signedIn ? "My account" : "Sign in"} className={iconBtn}>
            <span className={cn("grid size-8 place-items-center rounded-full", signedIn ? "bg-xo-coral text-white" : "bg-xo-bg")}><UserRound className="size-[18px]" strokeWidth={2.2} /></span>
          </Link>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" className={iconBtn}>
            <Menu className="size-[22px]" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <div className={cn("fixed inset-0 z-[70]", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open} inert={!open}>
        <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-xo-navy/50 transition-opacity duration-base", open ? "opacity-100" : "opacity-0")} />
        <div
          id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
          className={cn("absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-white shadow-panel transition-transform duration-base ease-out-soft", open ? "translate-x-0" : "translate-x-full")}
        >
          <div className="flex h-14 items-center justify-between border-b border-xo-line pl-4 pr-1.5">
            <Wordmark />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className={iconBtn}><X className="size-[22px]" /></button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-2 py-3">
            <ul>
              {drawerNav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between rounded-lg px-3 text-[15px] font-semibold text-xo-navy hover:bg-xo-bg">
                    <span className="flex items-center gap-2">
                      {item.label}
                      {item.badge && <span className="rounded-pill bg-xo-coral px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-white">{item.badge}</span>}
                    </span>
                    <ChevronRight className="size-[18px] text-xo-navy-soft" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-2 border-t border-xo-line p-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
            {signedIn ? (
              <Link href={authPaths.afterSignIn} className="flex h-12 items-center justify-center rounded-pill bg-xo-coral font-bold text-white">My account</Link>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href={authPaths.signIn} className="flex h-12 items-center justify-center rounded-pill border border-xo-line font-bold text-xo-navy">Login</Link>
                <Link href={authPaths.signUp} className="flex h-12 items-center justify-center rounded-pill bg-xo-coral font-bold text-white">Sign Up</Link>
              </div>
            )}
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex h-11 items-center justify-center gap-2 text-sm font-semibold text-xo-navy-soft">
              <Phone className="size-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
