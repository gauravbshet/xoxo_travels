import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, UsersRound } from "lucide-react";
import { getUpcomingGroupTrips, tripStyleLabel } from "@/lib/data/group-trips";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/cn";
import { InView } from "@/components/motion/motion";
import { SectionHeading } from "./section-heading";

const dShort = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });

/* Upcoming fixed-date group trips with live seat counts. One list: a swipe
   row on mobile, a grid of four on desktop. */
export async function GroupTrips() {
  const trips = await getUpcomingGroupTrips(8);
  if (!trips.length) return null;

  return (
    <section aria-labelledby="trips-heading" className="pt-10 lg:pt-20">
      <div className="container-x">
        <SectionHeading id="trips-heading" eyebrow="Trending group trips" title="Fixed dates. New friends." blurb="Small groups led by someone who knows the place. Seats fill fast." action={{ label: "All departures", href: "/group-trips" }} />
      </div>
      <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 sm:scroll-px-6 sm:px-6 lg:mx-auto lg:grid lg:max-w-[80rem] lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-8 lg:pb-0">
        {trips.map((t, i) => {
          const full = t.seatsLeft <= 0;
          const low = !full && t.seatsLeft <= 5;
          const pct = Math.min(100, Math.round(((t.seatsTotal - t.seatsLeft) / Math.max(1, t.seatsTotal)) * 100));
          return (
            <InView as="li" key={t.id} delay={(i % 4) * 0.06} className={cn("w-[78%] shrink-0 snap-start min-[480px]:w-[60%] sm:w-[44%] lg:w-auto", i >= 4 && "lg:hidden")}>
              <Link href={`/group-trips/${t.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-tile transition-shadow hover:shadow-panel">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 44vw, 78vw" className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-pill bg-white/95 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-xo-navy">{tripStyleLabel[t.style]}</span>
                  <span className={cn("absolute bottom-3 left-3 rounded-pill px-2.5 py-1 text-[11px] font-extrabold", full ? "bg-xo-navy text-white" : low ? "bg-xo-coral text-white" : "bg-xo-yellow text-xo-navy")}>
                    {full ? "Sold out" : `${t.seatsLeft} ${t.seatsLeft === 1 ? "seat" : "seats"} left`}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="line-clamp-1 text-[16px] font-extrabold text-xo-navy">{t.title}</h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-xo-navy-soft"><MapPin className="size-3.5 shrink-0" />{t.destinationName} · {t.nights}N/{t.days}D</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-xo-navy-soft"><CalendarDays className="size-3.5 shrink-0" />{dShort.format(new Date(t.startDate))} – {dShort.format(new Date(t.endDate))}</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-xo-bg" role="img" aria-label={`${pct}% of seats booked`}>
                    <div className={cn("h-full rounded-full", low || full ? "bg-xo-coral" : "bg-xo-teal")} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                    <p className="text-[11px] leading-tight text-xo-navy-soft">per person<br /><span className="text-[17px] font-extrabold text-xo-navy">{formatINR(t.price)}</span></p>
                    <span className="inline-flex h-10 items-center gap-1.5 rounded-pill bg-xo-coral px-4 text-[13px] font-extrabold text-white transition-colors group-hover:bg-xo-coral-600">
                      <UsersRound className="size-4" strokeWidth={2.4} />{full ? "Join waitlist" : "Join Trip"}
                    </span>
                  </div>
                </div>
              </Link>
            </InView>
          );
        })}
      </ul>
    </section>
  );
}
