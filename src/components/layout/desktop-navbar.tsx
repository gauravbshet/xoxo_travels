"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { desktopNav } from "@/config/site-nav";
import { authPaths } from "@/lib/auth/config";
import { useSignedIn } from "@/components/auth/auth-buttons";
import { Wordmark } from "@/components/brand/wordmark";

/** White top bar for screens 1024px and up. Sticky; gains a shadow once scrolled. */
export function DesktopNavbar({ scrolled }: { scrolled: boolean }) {
  const pathname = usePathname();
  const signedIn = useSignedIn();
  const under = (href: string) => pathname === href || pathname.startsWith(href + "/");
  // Chats belong to Find a Partner, so its tab stays lit there too.
  const active = (href: string) => !href.includes("#") && (under(href) || (href === "/partners" && under("/chat")));

  return (
    <div className={cn("hidden border-b bg-white transition-shadow duration-base lg:block", scrolled ? "border-transparent shadow-tile" : "border-xo-line")}>
      <div className="container-x flex h-[72px] items-center gap-6">
        <Wordmark size="lg" />

        <nav aria-label="Main" className="ml-2 flex-1 xl:ml-6">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {desktopNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-10 items-center gap-1.5 rounded-pill px-3 text-[14.5px] font-semibold transition-colors duration-fast xl:px-3.5",
                    active(item.href) ? "bg-xo-coral-50 text-xo-coral-600" : "text-xo-navy hover:bg-xo-bg hover:text-xo-coral-600",
                  )}
                >
                  {item.short ? (<><span className="xl:hidden">{item.short}</span><span className="hidden xl:inline">{item.label}</span></>) : item.label}
                  {item.badge && (
                    <span className="rounded-pill bg-xo-coral px-1.5 py-0.5 text-[10px] font-extrabold uppercase leading-none tracking-wide text-white">{item.badge}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {signedIn ? (
            <Link href={authPaths.afterSignIn} className="inline-flex h-10 items-center rounded-pill bg-xo-coral px-5 text-sm font-bold text-white transition-colors hover:bg-xo-coral-600 active:scale-[0.97]">
              My account
            </Link>
          ) : (
            <>
              <Link href={authPaths.signIn} className="inline-flex h-10 items-center rounded-pill border border-xo-line px-5 text-sm font-bold text-xo-navy transition-colors hover:border-xo-navy active:scale-[0.97]">
                Login
              </Link>
              <Link href={authPaths.signUp} className="inline-flex h-10 items-center rounded-pill bg-xo-coral px-5 text-sm font-bold text-white shadow-[0_8px_18px_-8px_rgb(227_75_67/0.7)] transition-colors hover:bg-xo-coral-600 active:scale-[0.97]">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
