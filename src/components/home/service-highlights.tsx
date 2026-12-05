import Link from "next/link";
import { BadgePercent, Headset, ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";
import { InView } from "@/components/motion/motion";

const items: { icon: LucideIcon; title: string; body: string; short: string; href: string }[] = [
  { icon: BadgePercent, title: "Best Travel Deals", body: "Bundled flights, stays and sightseeing at honest prices.", short: "Honest bundled prices", href: "/offers" },
  { icon: ShieldCheck, title: "Secure Bookings", body: "Pay by UPI, card or net banking through Razorpay.", short: "Razorpay-secured payments", href: "/policies/cancellation" },
  { icon: Headset, title: "24×7 Support", body: "Real people on call and WhatsApp, before and during your trip.", short: "Call or WhatsApp us anytime", href: "/support" },
  { icon: UsersRound, title: "Find Travel Partners", body: "Meet travellers near you heading the same way.", short: "Travellers going your way", href: "/partners" },
];

/* Four benefits directly under the booking search. Desktop: one row of four.
   Mobile: a 2×2 grid of compact tiles. */
export function ServiceHighlights() {
  return (
    <section aria-label="Why book with XOXO" className="container-x pt-6 lg:pt-10">
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-xo-line lg:rounded-2xl lg:bg-white lg:py-2 lg:shadow-tile">
        {items.map(({ icon: Icon, title, body, short, href }, i) => (
          <InView as="li" key={title} delay={i * 0.06} y={10}>
            <Link href={href} className="group flex h-full items-center gap-2.5 rounded-2xl bg-white p-3 shadow-tile transition-colors hover:bg-xo-coral-50/60 lg:items-center lg:gap-4 lg:rounded-none lg:bg-transparent lg:px-6 lg:py-4 lg:shadow-none lg:hover:bg-transparent">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl border-[1.5px] border-xo-coral/30 text-xo-coral transition-colors group-hover:border-xo-coral lg:size-12 lg:rounded-full">
                <Icon className="size-5 lg:size-[22px]" strokeWidth={1.9} />
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-bold leading-tight text-xo-navy lg:text-[15px]">{title}</span>
                <span className="mt-0.5 block text-[12px] leading-snug text-xo-navy-soft lg:hidden">{short}</span>
                <span className="mt-0.5 hidden text-[13px] leading-snug text-xo-navy-soft lg:block">{body}</span>
              </span>
            </Link>
          </InView>
        ))}
      </ul>
    </section>
  );
}
