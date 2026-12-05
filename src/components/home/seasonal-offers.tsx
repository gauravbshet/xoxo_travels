import Link from "next/link";
import { Clock } from "lucide-react";
import { appliesToLabel, getActiveOffers, type Offer } from "@/lib/data/offers";
import { scopeHref } from "@/lib/data/promos";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/cn";
import { InView } from "@/components/motion/motion";
import { SectionHeading } from "./section-heading";
import { CouponCode } from "./coupon-code";
import { Sparkle } from "./doodles";

const TONES: Record<Offer["tone"], { card: string; big: string }> = {
  coral: { card: "bg-xo-coral text-white", big: "text-white" },
  blue: { card: "bg-xo-navy text-white", big: "text-xo-yellow" },
  green: { card: "bg-xo-teal text-white", big: "text-white" },
  yellow: { card: "bg-xo-yellow text-xo-navy", big: "text-xo-navy" },
};

const dLong = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });

/* Live coupon codes (the same ones checkout accepts), styled as tear-off tickets. */
export async function SeasonalOffers() {
  const offers = await getActiveOffers(4);
  if (!offers.length) return null;

  return (
    <section aria-labelledby="seasonal-heading" className="container-x pt-10 lg:pt-20">
      <SectionHeading id="seasonal-heading" eyebrow="Seasonal travel offers" title="Codes that actually work" blurb="Apply at checkout. Each one shows exactly what it applies to." action={{ label: "All offers", href: "/offers" }} />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {offers.map((o, i) => {
          const t = TONES[o.tone];
          return (
            <InView as="li" key={o.id} delay={i * 0.06}>
              <div className={cn("relative flex h-full flex-col overflow-hidden rounded-[1.25rem] shadow-tile", t.card)}>
                <Sparkle className="absolute right-4 top-4 size-5 opacity-60" />
                <div className="flex-1 p-5 pb-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] opacity-80">{appliesToLabel[o.appliesTo]}</p>
                  <p className={cn("mt-1 font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.04em]", t.big)}>
                    {o.kind === "percent" ? `${o.value}% OFF` : `${formatINR(o.value)} OFF`}
                  </p>
                  <h3 className="mt-2 text-[15px] font-bold leading-snug"><Link href={scopeHref[o.appliesTo]} className="underline-offset-4 hover:underline">{o.title}</Link></h3>
                  <p className="mt-1 text-[13px] leading-snug opacity-85">{o.blurb}</p>
                </div>
                {/* Perforation */}
                <div className="relative mx-5 border-t-2 border-dashed border-current/30" aria-hidden="true">
                  <span className="absolute -left-8 -top-[9px] size-4 rounded-full bg-xo-bg" />
                  <span className="absolute -right-8 -top-[9px] size-4 rounded-full bg-xo-bg" />
                </div>
                <div className="flex items-center justify-between gap-2 p-5 pt-4">
                  <CouponCode code={o.code} />
                  <p className="flex items-center gap-1 text-[11.5px] font-semibold opacity-85"><Clock className="size-3.5" />Till {dLong.format(new Date(o.validTill))}</p>
                </div>
              </div>
            </InView>
          );
        })}
      </ul>
    </section>
  );
}
