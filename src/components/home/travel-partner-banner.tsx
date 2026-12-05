import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { partnerShots } from "@/config/home-media";
import { partnerPreviews } from "@/lib/data/community";
import { InView, Pressable } from "@/components/motion/motion";
import { HandArrow, Sparkle, Squiggle } from "./doodles";

/* The signature feature. Desktop: a wide teal band with the group photo on the
   left. Mobile: a compact teal card. The avatars are illustrative initials,
   not real members (real matches live behind sign-in on /partners). */

const AVATAR_TONES = ["bg-xo-coral", "bg-xo-yellow text-xo-navy", "bg-xo-navy", "bg-white text-xo-teal-700"];

function Avatars({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "size-8 text-[12px]" : "size-11 text-[15px]";
  return (
    <div className="flex items-center">
      <ul className="flex -space-x-2.5" aria-hidden="true">
        {[...partnerPreviews.map((p) => p.name), "+"].map((n, i) => (
          <li key={n} className={`grid ${dim} place-items-center rounded-full font-extrabold text-white ring-[3px] ring-xo-teal ${AVATAR_TONES[i % AVATAR_TONES.length]}`}>{n === "+" ? "+" : n[0]}</li>
        ))}
      </ul>
    </div>
  );
}

const CTA = "inline-flex items-center gap-2 rounded-pill bg-xo-coral font-extrabold text-white shadow-[0_14px_28px_-14px_rgb(0_0_0/0.6)] transition-colors hover:bg-xo-coral-600";

export function TravelPartnerBanner() {
  const sample = partnerPreviews[1];
  return (
    <section aria-labelledby="partner-heading" className="container-x pt-10 lg:pt-20">
      {/* Desktop */}
      <InView className="relative hidden overflow-hidden rounded-[2rem] bg-xo-teal lg:grid lg:min-h-[440px] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative m-4 mr-0 overflow-hidden rounded-[1.5rem]">
          <Image src={partnerShots.desktop.src} alt={partnerShots.desktop.alt} fill sizes="(min-width: 1280px) 620px, 50vw" className="object-cover" style={{ objectPosition: partnerShots.desktop.position }} />
          {/* Illustrative match card */}
          <div className="absolute bottom-5 left-5 w-64 rounded-2xl bg-white/95 p-3.5 text-xo-navy shadow-panel backdrop-blur" aria-hidden="true">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-xo-coral font-extrabold text-white">{sample.name[0]}</span>
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-sm font-extrabold">{sample.name} <BadgeCheck className="size-4 text-xo-teal-700" /></p>
                <p className="flex items-center gap-1 text-xs text-xo-navy-soft"><MapPin className="size-3" /> {sample.city} → {sample.destination}</p>
              </div>
            </div>
            <p className="mt-2.5 rounded-lg bg-xo-bg px-2.5 py-1.5 text-xs font-semibold">Going {sample.dates} · {sample.distanceKm} km away</p>
          </div>
        </div>

        <div className="relative flex flex-col justify-center px-12 py-12 xl:px-16">
          <Sparkle className="absolute right-12 top-12 size-6 text-xo-yellow" />
          <Sparkle className="absolute right-24 top-24 size-3 text-white/70" />
          <span className="w-fit -rotate-2 rounded-md bg-xo-yellow px-3 py-1.5 font-display text-[15px] font-extrabold uppercase tracking-wide text-xo-navy shadow-[4px_4px_0_var(--color-xo-navy)]">
            Don&apos;t travel alone.
          </span>
          <h2 id="partner-heading" className="mt-5 font-display text-[3.6rem] font-extrabold leading-[0.95] tracking-[-0.04em] text-white [text-shadow:0_2px_18px_rgb(33_122_114/0.6)] xl:text-[4.2rem]">
            Find your<br />travel people.
          </h2>
          <Squiggle className="mt-3 h-4 w-36 text-xo-yellow" />
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-xo-navy">
            Tell us where and when. We show travellers near you heading to the same place on overlapping dates. Chat opens once you both accept.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <Avatars />
            <p className="text-sm font-bold text-xo-navy">Verified profiles,<br />city-level location only</p>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <Pressable><Link href="/partners" className={`${CTA} h-14 px-7 text-base`}>Find a Travel Partner <ArrowRight className="size-5" strokeWidth={2.6} /></Link></Pressable>
            <HandArrow className="w-16 -scale-x-100 rotate-[200deg] text-white/80" />
          </div>
        </div>
      </InView>

      {/* Mobile */}
      <InView className="relative overflow-hidden rounded-[1.6rem] bg-xo-teal lg:hidden">
        <div className="relative grid grid-cols-[1.15fr_1fr] items-stretch sm:grid-cols-[1.3fr_1fr]">
          <div className="relative z-10 p-5 pr-2 sm:p-7">
            <span className="inline-block -rotate-2 rounded bg-xo-yellow px-2 py-1 text-[10.5px] font-extrabold uppercase tracking-wide text-xo-navy">Don&apos;t travel alone</span>
            <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-[1] tracking-[-0.03em] text-white min-[400px]:text-[1.95rem] sm:text-4xl">Find Your Travel Partner</h2>
            <p className="mt-2 text-[13px] leading-snug text-xo-navy sm:text-[15px]">Meet verified travellers near you going the same way.</p>
            <div className="mt-3"><Avatars size="sm" /></div>
          </div>
          <div className="relative min-h-[220px]">
            <Image src={partnerShots.mobile.src} alt={partnerShots.mobile.alt} fill sizes="(min-width: 640px) 40vw, 45vw" className="object-cover [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]" style={{ objectPosition: partnerShots.mobile.position }} />
          </div>
        </div>
        <div className="px-5 pb-5 sm:px-7 sm:pb-7">
          <Link href="/partners" className={`${CTA} h-12 w-full justify-center text-[15px]`}>Find a Travel Partner <ArrowRight className="size-4" strokeWidth={2.6} /></Link>
        </div>
      </InView>
    </section>
  );
}
