"use client";

import * as React from "react";
import { DesktopNavbar } from "./desktop-navbar";
import { MobileNavbar } from "./mobile-navbar";

/* Site header: separate desktop (≥1024px) and mobile compositions in one
   sticky element. The mobile bottom tab bar lives in the site layout. */
export function Navbar() {
  const scrolled = useScrolled(8);
  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[80] focus:rounded-pill focus:bg-xo-navy focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <DesktopNavbar scrolled={scrolled} />
      <MobileNavbar scrolled={scrolled} />
    </header>
  );
}

/** True once the page is scrolled past `threshold` px. */
function useScrolled(threshold: number) {
  const subscribe = React.useCallback((cb: () => void) => {
    window.addEventListener("scroll", cb, { passive: true });
    return () => window.removeEventListener("scroll", cb);
  }, []);
  return React.useSyncExternalStore(subscribe, () => window.scrollY > threshold, () => false);
}
