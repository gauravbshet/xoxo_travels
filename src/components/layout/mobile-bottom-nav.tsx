"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Compass, Heart, House, UserRound, UsersRound, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { hasOwnBottomBar } from "@/config/site-nav";
import { authPaths } from "@/lib/auth/config";

const tabs: { label: string; href: string; icon: LucideIcon; match: (p: string) => boolean }[] = [
  { label: "Home", href: "/", icon: House, match: (p) => p === "/" },
  { label: "Explore", href: "/destinations", icon: Compass, match: (p) => /^\/(destinations|holidays|group-trips|offers|visa)(\/|$)/.test(p) },
  { label: "Partners", href: "/partners", icon: UsersRound, match: (p) => /^\/(partners|chat)(\/|$)/.test(p) },
  { label: "Saved", href: "/saved", icon: Heart, match: (p) => p.startsWith("/saved") },
  { label: "Profile", href: authPaths.afterSignIn, icon: UserRound, match: (p) => /^\/(account|sign-in|sign-up)(\/|$)/.test(p) },
];

/**
 * App-style tab bar for screens under 1024px. Renders an in-flow spacer of the
 * same height, so it never covers the end of the page, and steps aside on
 * routes that have their own fixed booking bar.
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  if (hasOwnBottomBar(pathname)) return null;

  return (
    <>
      <div className="pb-safe-nav lg:hidden" aria-hidden="true" />
      <nav data-bottom-nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 border-t border-xo-line bg-white/95 backdrop-blur-md lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <ul className="mx-auto grid h-16 max-w-lg grid-cols-5">
          {tabs.map(({ label, href, icon: Icon, match }) => {
            const on = match(pathname);
            return (
              <li key={label}>
                <Link href={href} aria-current={on ? "page" : undefined} className="relative flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold">
                  {on && <motion.span layoutId="bottom-nav-pill" className="absolute top-0 h-[3px] w-8 rounded-b-full bg-xo-coral" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                  <motion.span whileTap={{ scale: 0.85 }} className={cn("grid h-7 w-12 place-items-center rounded-pill transition-colors", on ? "bg-xo-coral-50 text-xo-coral" : "text-xo-navy-soft")}>
                    <Icon className="size-[21px]" strokeWidth={on ? 2.4 : 2} fill={on && label === "Saved" ? "currentColor" : "none"} />
                  </motion.span>
                  <span className={on ? "text-xo-coral-600" : "text-xo-navy-soft"}>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
