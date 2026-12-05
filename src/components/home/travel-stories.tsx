import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { getCommunityPhotos } from "@/lib/data/community";
import { InView } from "@/components/motion/motion";
import { SectionHeading } from "./section-heading";

/* Traveller moments as tall "story" cards: swipe row on mobile, six across on
   desktop. Photos only for now, so there are no play buttons pretending to be video. */
export async function TravelStories() {
  const photos = await getCommunityPhotos();
  if (!photos.length) return null;

  return (
    <section aria-labelledby="stories-heading" className="pt-10 lg:pt-20">
      <div className="container-x">
        <SectionHeading id="stories-heading" eyebrow="Travel community" title="Stories from the road" blurb="Moments our travellers shared. Tag #XOXOTravels to be featured." action={{ label: "Read reviews", href: "/reviews" }} />
      </div>
      <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 sm:scroll-px-6 sm:px-6 lg:mx-auto lg:grid lg:max-w-[80rem] lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-8 lg:pb-0">
        {photos.map((p, i) => (
          <InView as="li" key={p.id} delay={i * 0.05} className={i % 2 ? "lg:mt-8" : undefined}>
            <Link href={p.href} className="group relative block aspect-[9/14] w-[42vw] max-w-[13rem] shrink-0 snap-start overflow-hidden rounded-[1.25rem] bg-xo-navy shadow-tile sm:w-[28vw] lg:w-auto lg:max-w-none">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 190px, (min-width: 640px) 28vw, 42vw" className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-110" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(38_55_70/0.45)_0%,transparent_30%,transparent_55%,rgb(38_55_70/0.88)_100%)]" />
              {/* Story-style progress ticks */}
              <div className="absolute inset-x-3 top-3 flex gap-1" aria-hidden="true">
                {[0, 1, 2].map((k) => <span key={k} className={`h-[3px] flex-1 rounded-full ${k === 0 ? "bg-white" : "bg-white/40"}`} />)}
              </div>
              <div className="absolute left-3 top-6 flex items-center gap-1.5">
                <span className="grid size-7 place-items-center rounded-full bg-xo-coral text-[11px] font-extrabold text-white ring-2 ring-white">{p.handle.replace("@", "")[0]?.toUpperCase()}</span>
                <span className="text-[11.5px] font-bold text-white drop-shadow">{p.handle}</span>
              </div>
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between text-white">
                <p className="flex items-center gap-1 text-[13px] font-extrabold"><MapPin className="size-3.5" />{p.place}</p>
                <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </Link>
          </InView>
        ))}
      </ul>
    </section>
  );
}
