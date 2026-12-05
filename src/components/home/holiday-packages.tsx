import Image from "next/image";
import Link from "next/link";
import { Hotel, Plane, Star, UtensilsCrossed, Car } from "lucide-react";
import { getFeaturedPackages } from "@/lib/data/packages";
import { formatINR } from "@/lib/format";
import type { Inclusion } from "@/lib/types";
import { cn } from "@/lib/cn";
import { InView } from "@/components/motion/motion";
import { SectionHeading } from "./section-heading";

const INCL: Partial<Record<Inclusion, { icon: typeof Plane; label: string }>> = {
  flights: { icon: Plane, label: "Flights" },
  hotel: { icon: Hotel, label: "Hotel" },
  meals: { icon: UtensilsCrossed, label: "Meals" },
  transfers: { icon: Car, label: "Transfers" },
};

/* Featured holiday packages: swipe row on mobile, grid of four on desktop. */
export async function HolidayPackages() {
  const packages = await getFeaturedPackages(8);
  if (!packages.length) return null;

  return (
    <section aria-labelledby="packages-heading" className="pt-10 lg:pt-20">
      <div className="container-x">
        <SectionHeading id="packages-heading" eyebrow="Holiday packages" title="All sorted, just pack" blurb="Flights, stays and sightseeing bundled into one price." action={{ label: "All packages", href: "/holidays" }} />
      </div>
      <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 sm:scroll-px-6 sm:px-6 lg:mx-auto lg:grid lg:max-w-[80rem] lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-8 lg:pb-0">
        {packages.map((p, i) => {
          const off = p.listPrice && p.listPrice > p.price ? Math.floor(((p.listPrice - p.price) / p.listPrice) * 100) : 0;
          return (
            <InView as="li" key={p.id} delay={(i % 4) * 0.06} className={cn("w-[78%] shrink-0 snap-start min-[480px]:w-[60%] sm:w-[44%] lg:w-auto", i >= 4 && "lg:hidden")}>
              <Link href={`/holidays/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-tile transition-shadow hover:shadow-panel">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 44vw, 78vw" className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105" />
                  {off >= 5 && <span className="absolute left-3 top-3 rounded-md bg-xo-coral px-2 py-1 text-[11px] font-extrabold text-white">{off}% OFF</span>}
                  {p.bestseller && <span className="absolute right-3 top-3 rounded-md bg-xo-yellow px-2 py-1 text-[11px] font-extrabold text-xo-navy">Bestseller</span>}
                  <span className="absolute bottom-3 left-3 rounded-pill bg-xo-navy/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">{p.nights}N / {p.days}D</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 text-[15.5px] font-extrabold leading-snug text-xo-navy">{p.title}</h3>
                    {p.reviewCount > 0 && (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-md bg-xo-teal/12 px-1.5 py-0.5 text-[12px] font-bold text-xo-teal-700"><Star className="size-3" fill="currentColor" />{p.rating.toFixed(1)}</span>
                    )}
                  </div>
                  <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                    {p.inclusions.filter((x) => INCL[x]).slice(0, 4).map((x) => {
                      const I = INCL[x]!;
                      return <li key={x} className="inline-flex items-center gap-1 text-[12px] text-xo-navy-soft"><I.icon className="size-3.5" />{I.label}</li>;
                    })}
                  </ul>
                  <div className="mt-auto flex items-end justify-between pt-4">
                    <p className="text-[11px] leading-tight text-xo-navy-soft">
                      {p.listPrice && p.listPrice > p.price && <span className="mr-1 line-through">{formatINR(p.listPrice)}</span>}
                      per person<br /><span className="text-[18px] font-extrabold text-xo-navy">{formatINR(p.price)}</span>
                    </p>
                    <span className={cn("inline-flex h-10 items-center rounded-pill border-[1.5px] border-xo-coral px-4 text-[13px] font-extrabold text-xo-coral-600 transition-colors group-hover:bg-xo-coral group-hover:text-white")}>View trip</span>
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
