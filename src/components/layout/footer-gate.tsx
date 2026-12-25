"use client";

import { usePathname } from "next/navigation";

/** Show the footer on sign-in and account routes. */
export function FooterGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const show = /^\/sign-in(\/|$)/.test(path) || /^\/account(\/|$)/.test(path);
  return show ? children : null;
}
