"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Inbox, MessageCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const tabs: { label: string; href: string; icon: LucideIcon; key: "discover" | "requests" | "messages"; match: (p: string) => boolean }[] = [
  { label: "Discover", href: "/partners", icon: Compass, key: "discover", match: (p) => p === "/partners" },
  { label: "Requests", href: "/partners/requests", icon: Inbox, key: "requests", match: (p) => p.startsWith("/partners/requests") },
  { label: "Messages", href: "/chat", icon: MessageCircle, key: "messages", match: (p) => p === "/chat" || p.startsWith("/chat/") },
];

/** Discover / Requests / Messages: one switcher across the three parts of Find a Partner. */
export function HubTabs({ counts, className }: { counts?: { requests: number; unread: number }; className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Find a partner" className={cn("w-full sm:w-auto", className)}>
      <ul className="grid grid-cols-3 gap-1 rounded-pill bg-cream-deep/80 p-1 sm:inline-grid">
        {tabs.map(({ label, href, icon: Icon, key, match }) => {
          const on = match(pathname);
          const n = key === "requests" ? counts?.requests : key === "messages" ? counts?.unread : 0;
          return (
            <li key={key}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "relative flex h-10 items-center justify-center gap-1.5 rounded-pill px-3 text-sm font-semibold transition-[background-color,color,box-shadow] sm:px-5",
                  on ? "bg-paper text-ink shadow-card" : "text-ink-soft hover:text-ink",
                )}
              >
                <Icon className={cn("size-4 shrink-0", on && "text-xo-coral")} aria-hidden="true" />
                <span>{label}</span>
                {n ? (
                  <span className="grid h-5 min-w-5 place-items-center rounded-pill bg-xo-coral px-1.5 text-[11px] font-bold text-white" aria-label={`${n} new`}>{n > 99 ? "99+" : n}</span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
