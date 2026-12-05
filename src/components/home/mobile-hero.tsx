import { heroShots } from "@/config/home-media";
import { FlightPath } from "@/components/motion/motion";
import { Rise } from "@/components/motion/rise";
import { ArtPicture } from "./art-picture";
import { BookingSearch } from "./booking-search";
import { Sparkle } from "./doodles";

/* Mobile hero (<1024px): compact scenic header with a dark gradient, so the
   booking card that overlaps it is visible without scrolling. */
export function MobileHero() {
  return (
    <section aria-labelledby="hero-title-m" className="relative lg:hidden">
      <div className="relative isolate h-[300px] overflow-hidden bg-xo-navy min-[400px]:h-[320px] sm:h-[380px]">
        <ArtPicture desktop={heroShots.desktop} mobile={heroShots.mobile} eager className="-z-10" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(38_55_70/0.35)_0%,rgb(38_55_70/0.2)_35%,rgb(38_55_70/0.85)_100%)]" />
        <FlightPath className="pointer-events-none absolute -right-6 top-3 w-60 opacity-80 sm:w-80" d="M10 120 C 80 30, 180 140, 250 70 S 350 20, 390 40" />
        <Sparkle className="pointer-events-none absolute right-8 top-[42%] size-4 text-xo-yellow" />

        <div className="absolute inset-x-0 bottom-[88px] px-5 text-white sm:px-8">
          <Rise delay={0.05}>
            <h1 id="hero-title-m" className="max-w-[18rem] text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.03em] min-[400px]:text-[2.35rem] sm:max-w-md sm:text-5xl">
              Where do you want to go <span className="text-xo-yellow">next?</span>
            </h1>
          </Rise>
          <Rise delay={0.15}>
            <p className="mt-2.5 max-w-[19rem] text-[14.5px] leading-snug text-white/90 sm:max-w-md sm:text-base">
              Book trips, discover new places and find your travel tribe.
            </p>
          </Rise>
        </div>
      </div>

      <Rise delay={0.25} className="relative z-10 -mt-[72px] px-4 sm:px-6">
        <BookingSearch variant="mobile" />
      </Rise>
    </section>
  );
}
