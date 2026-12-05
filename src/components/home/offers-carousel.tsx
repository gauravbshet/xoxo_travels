"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";
import { campaignShots, type Shot } from "@/config/home-media";
import { HandArrow, PalmDoodle, Sparkle, Squiggle, StampRing, Starburst, SunDoodle } from "./doodles";

export type Campaign = { id: "bali" | "kashmir" | "thailand" | "weekend"; href: string; fromPrice: number; nights: number; maxOff: number; count: number };

const AUTOPLAY_MS = 6500;

export function OffersCarousel({ campaigns }: { campaigns: Campaign[] }) {
  return (
    <>
      <DesktopCarousel campaigns={campaigns} />
      <MobileCarousel campaigns={campaigns} />
    </>
  );
}

/* ───────── Desktop: one wide banner at a time, arrows + dots, gentle autoplay ───────── */

function DesktopCarousel({ campaigns }: { campaigns: Campaign[] }) {
  const [[index, dir], setState] = React.useState<[number, number]>([0, 1]);
  const [paused, setPaused] = React.useState(false);
  const reduce = useReducedMotion();
  const n = campaigns.length;
  const go = React.useCallback((step: number) => setState(([i]) => [(i + step + n) % n, step]), [n]);
  const to = (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  React.useEffect(() => {
    if (paused || reduce || n < 2) return;
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce, n, go]);

  const c = campaigns[index];
  return (
    <div
      className="container-x hidden lg:block"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}
    >
      <div role="region" aria-roledescription="carousel" aria-label="Travel offers" className="relative">
        <div className="relative h-[400px] overflow-hidden rounded-[1.75rem] bg-xo-navy shadow-panel xl:h-[420px]">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={c.id}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0.6 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d > 0 ? "-30%" : "30%", opacity: 0 }),
              }}
              initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${n}`}
            >
              <DesktopBanner c={c} shot={campaignShots[c.id].desktop} />
            </motion.div>
          </AnimatePresence>
        </div>

        {n > 1 && (
          <>
            <ArrowButton side="left" onClick={() => go(-1)} />
            <ArrowButton side="right" onClick={() => go(1)} />
            <div className="mt-5 flex items-center justify-center gap-2">
              {campaigns.map((x, i) => (
                <button key={x.id} type="button" onClick={() => to(i)} aria-label={`Show offer ${i + 1}`} aria-current={i === index}
                  className="grid h-6 place-items-center px-0.5">
                  <span className={cn("block h-2 rounded-full transition-all duration-300", i === index ? "w-8 bg-xo-coral" : "w-2 bg-xo-navy/20 hover:bg-xo-navy/40")} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ArrowButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      type="button" onClick={onClick} aria-label={side === "left" ? "Previous offer" : "Next offer"}
      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
      className={cn("absolute top-[200px] z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-xo-navy shadow-panel xl:top-[210px]", side === "left" ? "-left-5" : "-right-5")}
    >
      <Icon className="size-6" strokeWidth={2.4} />
    </motion.button>
  );
}

/* ───────── Mobile: native swipe (scroll-snap) with synced dots ───────── */

function MobileCarousel({ campaigns }: { campaigns: Campaign[] }) {
  const ref = React.useRef<HTMLUListElement>(null);
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll("[data-i]").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const scrollTo = (i: number) => {
    const li = ref.current?.querySelector<HTMLElement>(`[data-i="${i}"]`);
    li?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <div className="lg:hidden" role="region" aria-roledescription="carousel" aria-label="Travel offers">
      <ul ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 sm:scroll-px-6 sm:px-6">
        {campaigns.map((c, i) => (
          <li key={c.id} data-i={i} className="w-[calc(100%-1.75rem)] shrink-0 snap-start sm:w-[calc(50%-0.4rem)]" aria-roledescription="slide" aria-label={`${i + 1} of ${campaigns.length}`}>
            <MobileBanner c={c} shot={campaignShots[c.id].mobile} />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-center gap-1.5">
        {campaigns.map((c, i) => (
          <button key={c.id} type="button" onClick={() => scrollTo(i)} aria-label={`Show offer ${i + 1}`} aria-current={i === active} className="grid h-6 place-items-center px-0.5">
            <span className={cn("block h-1.5 rounded-full transition-all duration-300", i === active ? "w-6 bg-xo-coral" : "w-1.5 bg-xo-navy/25")} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────── Creative ───────── */

function Photo({ shot, sizes, className }: { shot: Shot; sizes: string; className?: string }) {
  return <Image src={shot.src} alt={shot.alt} fill sizes={sizes} className={cn("object-cover", className)} style={{ objectPosition: shot.position }} />;
}

function Cta({ href, label = "Explore Deals", tone = "coral", className }: { href: string; label?: string; tone?: "coral" | "white" | "navy"; className?: string }) {
  const tones = { coral: "bg-xo-coral text-white hover:bg-xo-coral-600", white: "bg-white text-xo-navy hover:bg-xo-yellow", navy: "bg-xo-navy text-white hover:bg-black" };
  return (
    <motion.span whileHover={{ x: 3 }} whileTap={{ scale: 0.96 }} className="inline-block">
      <Link href={href} className={cn("inline-flex h-11 items-center gap-2 rounded-pill px-5 text-sm font-extrabold shadow-[0_10px_20px_-10px_rgb(0_0_0/0.5)] transition-colors lg:h-12 lg:px-6 lg:text-[15px]", tones[tone], className)}>
        {label} <ArrowRight className="size-4" strokeWidth={2.6} />
      </Link>
    </motion.span>
  );
}

function OffSticker({ c, className, tone = "yellow" }: { c: Campaign; className?: string; tone?: "yellow" | "coral" | "white" }) {
  const colours = { yellow: "text-xo-yellow [&_.t]:text-xo-navy", coral: "text-xo-coral [&_.t]:text-white", white: "text-white [&_.t]:text-xo-coral" };
  return c.maxOff >= 5 ? (
    <Starburst className={cn(colours[tone], className)}>
      <span className="t block text-[0.62em] font-extrabold uppercase tracking-wide">Up to</span>
      <span className="t block font-display text-[1.7em] font-extrabold tracking-tight">{c.maxOff}%</span>
      <span className="t block text-[0.62em] font-extrabold uppercase tracking-wide">off</span>
    </Starburst>
  ) : (
    <Starburst className={cn(colours[tone], className)}>
      <span className="t block text-[0.6em] font-extrabold uppercase">From</span>
      <span className="t block font-display text-[1.05em] font-extrabold">{formatINR(c.fromPrice)}</span>
    </Starburst>
  );
}

const fromLine = (c: Campaign) => `${c.count} ${c.count === 1 ? "package" : "packages"} · from ${formatINR(c.fromPrice)}/person`;

function DesktopBanner({ c, shot }: { c: Campaign; shot: Shot }) {
  const sizes = "(min-width: 1280px) 1216px, 100vw";
  switch (c.id) {
    case "bali":
      return (
        <div className="relative size-full">
          <Photo shot={shot} sizes={sizes} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(38_55_70/0.92)_0%,rgb(38_55_70/0.6)_45%,transparent_75%)]" />
          <div className="relative flex h-full flex-col justify-center px-14 text-white">
            <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.3em] text-xo-yellow"><Sparkle className="size-4" /> Island season</p>
            <h3 className="mt-3 font-display text-[6.5rem] font-extrabold leading-[0.82] tracking-[-0.05em]">
              BALI<br /><span className="text-transparent [-webkit-text-stroke:2px_white]">ESCAPE</span>
            </h3>
            <p className="mt-5 max-w-sm text-[17px] text-white/85">Temples, rice terraces and private-pool villas. {fromLine(c)}.</p>
            <div className="mt-6"><Cta href={c.href} /></div>
          </div>
          <OffSticker c={c} className="absolute right-[26%] top-10 size-36 rotate-[-10deg] text-[17px]" />
          <PalmDoodle className="absolute bottom-6 right-8 size-20 text-white/70" />
        </div>
      );
    case "kashmir":
      return (
        <div className="relative size-full">
          <Photo shot={shot} sizes={sizes} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(38_55_70/0.35),rgb(38_55_70/0.8))]" />
          <div className="relative flex h-full flex-col items-center justify-center text-center text-white">
            <span className="rounded-pill bg-xo-coral px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em]">Winter special</span>
            <p className="mt-4 font-display text-3xl font-bold italic tracking-tight text-white/90">Winter in</p>
            <h3 className="font-display text-[7rem] font-extrabold leading-[0.85] tracking-[-0.05em] drop-shadow-[0_8px_30px_rgb(0_0_0/0.35)]">KASHMIR</h3>
            <p className="mt-4 text-[17px] text-white/85">Snow, shikaras and Gulmarg gondolas. {fromLine(c)}.</p>
            <div className="mt-6"><Cta href={c.href} tone="white" /></div>
          </div>
          <StampRing id="stamp-kashmir-d" text="SNOW · SHIKARA · SAFFRON · " className="absolute left-10 top-10 size-32 rotate-[-12deg] text-white/80" />
          <OffSticker c={c} tone="coral" className="absolute bottom-10 right-12 size-32 rotate-[8deg] text-[15px]" />
        </div>
      );
    case "thailand":
      return (
        <div className="relative grid size-full grid-cols-[0.95fr_1.05fr]">
          <div className="relative z-10 flex flex-col justify-center bg-xo-coral pl-14 pr-6 text-white [clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]">
            <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-xo-yellow">Sawasdee!</p>
            <h3 className="mt-2 font-display text-[5.6rem] font-extrabold leading-[0.84] tracking-[-0.05em]">THAILAND<br /><span className="text-xo-navy">CALLING</span></h3>
            <Squiggle className="mt-3 h-4 w-40 text-xo-yellow" />
            <p className="mt-4 max-w-xs text-[16px] text-white/90">Bangkok nights, Phuket beaches, Krabi cliffs. {fromLine(c)}.</p>
            <div className="mt-6"><Cta href={c.href} tone="navy" /></div>
          </div>
          <div className="relative -ml-[14%]">
            <Photo shot={shot} sizes="(min-width: 1280px) 700px, 60vw" />
            <OffSticker c={c} className="absolute right-12 top-10 size-36 rotate-[12deg] text-[17px]" />
            <SunDoodle className="absolute bottom-8 right-10 size-16 text-white" />
          </div>
        </div>
      );
    case "weekend":
      return (
        <div className="relative grid size-full grid-cols-[1fr_1fr] bg-xo-yellow">
          <div className="flex flex-col justify-center pl-14 text-xo-navy">
            <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-xo-coral-600">Short on leave?</p>
            <h3 className="mt-2 font-display text-[5.4rem] font-extrabold leading-[0.84] tracking-[-0.05em]">WEEKEND<br />GETAWAYS</h3>
            <p className="mt-4 max-w-sm text-[16px] text-xo-navy/80">Three nights or less, flights and stay sorted. {fromLine(c)}.</p>
            <div className="mt-6 flex items-center gap-4"><Cta href={c.href} /><HandArrow className="w-20 -rotate-12 text-xo-navy" /></div>
          </div>
          <div className="relative">
            <div className="absolute right-14 top-1/2 h-[300px] w-[420px] -translate-y-1/2 rotate-[4deg] rounded-xl bg-white p-3 pb-12 shadow-panel">
              <div className="relative size-full overflow-hidden rounded-lg"><Photo shot={shot} sizes="420px" /></div>
              <p className="absolute inset-x-0 bottom-3 text-center font-display text-lg font-bold text-xo-navy">Fri → Sun ✈</p>
            </div>
            <OffSticker c={c} tone="coral" className="absolute left-2 top-8 size-32 -rotate-12 text-[15px]" />
          </div>
        </div>
      );
  }
}

function MobileBanner({ c, shot }: { c: Campaign; shot: Shot }) {
  const sizes = "(min-width: 640px) 50vw, 92vw";
  const frame = "relative block aspect-[4/5] overflow-hidden rounded-[1.4rem] shadow-panel min-[400px]:aspect-[5/6]";
  switch (c.id) {
    case "bali":
      return (
        <div className={frame}>
          <Photo shot={shot} sizes={sizes} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(38_55_70/0.75)_0%,transparent_45%,rgb(38_55_70/0.85)_100%)]" />
          <div className="absolute inset-x-5 top-5 text-white">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-xo-yellow">Island season</p>
            <h3 className="mt-1 font-display text-[3.6rem] font-extrabold leading-[0.84] tracking-[-0.05em]">BALI<br /><span className="text-transparent [-webkit-text-stroke:1.5px_white]">ESCAPE</span></h3>
          </div>
          <OffSticker c={c} className="absolute right-3 top-[40%] size-24 rotate-[-10deg] text-[12px]" />
          <div className="absolute inset-x-5 bottom-5 text-white">
            <p className="mb-3 text-[13px] text-white/90">{fromLine(c)}</p>
            <Cta href={c.href} />
          </div>
        </div>
      );
    case "kashmir":
      return (
        <div className={frame}>
          <Photo shot={shot} sizes={sizes} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(38_55_70/0.1)_0%,rgb(38_55_70/0.35)_40%,rgb(38_55_70/0.92)_100%)]" />
          <span className="absolute left-5 top-5 rounded-pill bg-xo-coral px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.25em] text-white">Winter special</span>
          <OffSticker c={c} tone="white" className="absolute right-3 top-3 size-24 rotate-[10deg] text-[12px]" />
          <div className="absolute inset-x-5 bottom-5 text-white">
            <p className="font-display text-xl font-bold italic text-white/90">Winter in</p>
            <h3 className="font-display text-[3.4rem] font-extrabold leading-[0.85] tracking-[-0.05em]">KASHMIR</h3>
            <p className="mb-3 mt-2 text-[13px] text-white/90">{fromLine(c)}</p>
            <Cta href={c.href} tone="white" />
          </div>
        </div>
      );
    case "thailand":
      return (
        <div className={cn(frame, "bg-xo-coral")}>
          <div className="absolute inset-x-0 bottom-0 h-[58%]"><Photo shot={shot} sizes={sizes} /></div>
          <div className="absolute inset-x-0 top-0 h-[50%] bg-xo-coral [clip-path:polygon(0_0,100%_0,100%_78%,0_100%)]" />
          <div className="absolute inset-x-5 top-5 text-white">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-xo-yellow">Sawasdee!</p>
            <h3 className="mt-1 font-display text-[3rem] font-extrabold leading-[0.84] tracking-[-0.05em]">THAILAND<br /><span className="text-xo-navy">CALLING</span></h3>
          </div>
          <OffSticker c={c} className="absolute right-3 top-[38%] size-24 rotate-[12deg] text-[12px]" />
          <div className="absolute inset-x-5 bottom-5">
            <p className="mb-3 inline-block rounded-md bg-xo-navy/75 px-2 py-1 text-[12.5px] text-white backdrop-blur-sm">{fromLine(c)}</p>
            <div><Cta href={c.href} tone="navy" /></div>
          </div>
        </div>
      );
    case "weekend":
      return (
        <div className={cn(frame, "bg-xo-yellow")}>
          <div className="absolute inset-x-5 top-5 text-xo-navy">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-xo-coral-600">Short on leave?</p>
            <h3 className="mt-1 font-display text-[2.9rem] font-extrabold leading-[0.84] tracking-[-0.05em]">WEEKEND<br />GETAWAYS</h3>
          </div>
          <div className="absolute bottom-[86px] left-1/2 h-[42%] w-[78%] -translate-x-1/2 rotate-[3deg] rounded-lg bg-white p-2 pb-7 shadow-panel">
            <div className="relative size-full overflow-hidden rounded"><Photo shot={shot} sizes="(min-width: 640px) 40vw, 72vw" /></div>
            <p className="absolute inset-x-0 bottom-1.5 text-center font-display text-sm font-bold text-xo-navy">Fri → Sun ✈</p>
          </div>
          <OffSticker c={c} tone="coral" className="absolute right-3 top-[34%] size-[5.5rem] -rotate-12 text-[11px]" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-2">
            <Cta href={c.href} />
            <p className="text-right text-[11.5px] font-semibold leading-tight text-xo-navy/80">{c.count} {c.count === 1 ? "package" : "packages"}<br />from {formatINR(c.fromPrice)}</p>
          </div>
        </div>
      );
  }
}
