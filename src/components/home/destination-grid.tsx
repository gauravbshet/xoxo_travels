import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDestinationBySlug } from "@/lib/data/destinations";
import { formatINR } from "@/lib/format";
import type { Destination } from "@/lib/types";
import { InView } from "@/components/motion/motion";
import { SectionHeading } from "./section-heading";
import { SaveButton } from "./save-button";

/* The six destinations on the homepage, all real catalogue entries.
   Manali and Udaipur aren't in the catalogue yet; Ladakh and Rajasthan
   (which includes Udaipur) stand in until they are. */
const PICKS = ["goa", "ladakh", "rajasthan", "dubai", "kashmir", "bali"];

export async function DestinationGrid() {
  const list = (await Promise.all(PICKS.map((s) => getDestinationBySlug(s)))).filter((d): d is Destination => d !== null);
  if (!list.length) return null;

  return (
    <section aria-labelledby="dest-heading" className="container-x pt-10 lg:pt-20">
      <SectionHeading
        id="dest-heading" eyebrow="Popular destinations" title="Trending right now"
        blurb="Hand-picked places with trips ready to book, at home and abroad."
        action={{ label: "Explore all destinations", href: "/destinations" }}
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        {list.map((d, i) => (
          <InView as="li" key={d.id} delay={(i % 6) * 0.06}>
            <div className="group relative">
            <Link href={`/destinations/${d.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-xo-navy shadow-tile lg:aspect-[3/4.2] lg:rounded-[1.5rem]">
              <Image
                src={d.image.src} alt={d.image.alt} fill
                sizes="(min-width: 1280px) 200px, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(38_55_70/0.92)_100%)] transition-opacity group-hover:opacity-95" />
              <div className="absolute inset-x-3 bottom-3 text-white lg:inset-x-4 lg:bottom-4">
                <h3 className="font-display text-[1.2rem] font-extrabold leading-tight tracking-tight lg:text-[1.45rem]">{d.name}</h3>
                <p className="mt-0.5 line-clamp-1 text-[12px] text-white/80 lg:text-[13px]">{d.tagline}</p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  {d.fromPrice !== null ? (
                    <p className="text-[12px] text-white/75">from <span className="text-[14px] font-extrabold text-white">{formatINR(d.fromPrice)}</span></p>
                  ) : <span />}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur-sm transition-colors group-hover:bg-xo-coral">
                    <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </Link>
            <SaveButton slug={d.slug} name={d.name} className="absolute right-2.5 top-2.5 size-9 lg:right-3 lg:top-3" />
            </div>
          </InView>
        ))}
      </ul>
    </section>
  );
}
