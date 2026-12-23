import { heroShots } from "@/config/home-media";
import { FlightPath, Parallax } from "@/components/motion/motion";
import { Rise } from "@/components/motion/rise";
import { ArtPicture } from "./art-picture";
import { BookingSearch } from "./booking-search";
import { CompassDoodle, Sparkle, Squiggle, SunDoodle } from "./doodles";

/* Desktop hero (≥1024px): cinematic photo, headline on the left, doodles and an
   animated flight path, and the booking panel floating over the bottom edge. */
export function DesktopHero() {
  return (
    <section aria-labelledby="hero-title-d" className="relative hidden lg:block">
      <div className="relative isolate h-[600px] overflow-hidden bg-xo-navy xl:h-[640px]">
        <Parallax className="absolute inset-0 -z-10" distance={90}>
          <ArtPicture desktop={heroShots.desktop} mobile={heroShots.mobile} eager />
        </Parallax>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgb(38_55_70/0.88)_0%,rgb(38_55_70/0.55)_38%,rgb(38_55_70/0.05)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-[linear-gradient(to_top,rgb(38_55_70/0.55),transparent)]" />

        {/* Decorations */}
        <FlightPath className="pointer-events-none absolute right-[3%] top-8 w-[22rem] xl:right-[4%] xl:top-10 xl:w-[30rem]" d="M10 140 C 90 40, 200 150, 270 70 S 360 20, 390 30" />
        <SunDoodle className="pointer-events-none absolute right-[30%] top-16 size-12 text-xo-yellow/90" />
        <CompassDoodle className="pointer-events-none absolute bottom-36 right-[8%] size-14 text-white/60" />
        <Sparkle className="pointer-events-none absolute left-[46%] top-[30%] size-5 animate-pulse text-xo-yellow" />
        <Sparkle className="pointer-events-none absolute left-[41%] top-[24%] size-3 text-white/70" />

        <div className="container-x relative pt-20 xl:pt-24">
          <div className="max-w-[56rem] text-white">
            <Rise delay={0.05}>
              <p className="inline-flex items-center gap-2 rounded-pill bg-white/15 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] ring-1 ring-white/25 backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-xo-yellow" aria-hidden="true" /> Holidays · Group trips · Travel partners
              </p>
            </Rise>
            <Rise delay={0.15}>
              <h1 id="hero-title-d" className="mt-5 text-[4rem] font-extrabold leading-[0.98] tracking-[-0.035em] xl:text-[4.6rem]">
                Your next <span className="relative inline-block text-xo-yellow">adventure<Squiggle className="absolute -bottom-2.5 left-0 h-3.5 w-full text-xo-coral" /></span><br />
                starts here.
              </h1>
            </Rise>
            <Rise delay={0.3}>
              <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-white/88">
                Discover incredible destinations, find your travel people and create unforgettable memories.
              </p>
            </Rise>
          </div>
        </div>
      </div>

      {/* Booking panel overlapping the photo */}
      <Rise delay={0.45} className="container-x relative z-10 -mt-[104px]">
        <BookingSearch variant="desktop" />
      </Rise>
    </section>
  );
}
