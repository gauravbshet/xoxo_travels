"use client";

import { usePathname } from "next/navigation";

/** Client request: the footer shows only on the home page and the sign-in / sign-up pages. */
export function FooterGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const show = path === "/" || /^\/sign-(in|up)(\/|$)/.test(path);
  return show ? children : null;
}
