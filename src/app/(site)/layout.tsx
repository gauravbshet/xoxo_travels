import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FooterGate } from "@/components/layout/footer-gate";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { CompareTray } from "@/components/packages/compare-tray";
import { MotionProvider } from "@/components/motion/motion";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      {/* Site chrome is hidden when printing (e.g. GST invoices) */}
      <div className="contents print:hidden">
        <Suspense fallback={<div className="h-14 bg-white sm:h-16 lg:h-[73px]" />}>
          <Navbar />
        </Suspense>
      </div>
      <main id="main" className="flex-1">{children}</main>
      <div className="contents print:hidden">
        <Suspense>
          <FooterGate><Footer /></FooterGate>
        </Suspense>
        <CompareTray />
        <Suspense>
          <MobileBottomNav />
        </Suspense>
      </div>
    </MotionProvider>
  );
}
