import Link from "next/link";
import { BadgeCheck, Quote, Star } from "lucide-react";
import { getFeaturedReviews, getTrustStats } from "@/lib/data/reviews";
import { InView } from "@/components/motion/motion";
import { SectionHeading } from "./section-heading";

const month = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric" });
const fmt = (v: number, decimals = 0) => v.toLocaleString("en-IN", { maximumFractionDigits: decimals, minimumFractionDigits: decimals });

/* Approved traveller reviews on a navy band, with the live trust numbers. */
export async function CustomerReviews() {
  const [reviews, allStats] = await Promise.all([getFeaturedReviews(6), getTrustStats()]);
  const stats = allStats.filter((s) => s.value > 0);
  if (!reviews.length) return null;

  return (
    <section aria-labelledby="reviews-heading" className="container-x pb-10 pt-10 lg:pb-20 lg:pt-20">
      <div className="overflow-hidden rounded-[1.6rem] bg-xo-navy px-4 py-7 text-white sm:px-6 lg:rounded-[2rem] lg:px-12 lg:py-14">
        <SectionHeading id="reviews-heading" light eyebrow="Customer reviews" title="Travellers who came back smiling" action={{ label: "All reviews", href: "/reviews" }} />

        {stats.length > 0 && (
          <dl className="mb-6 flex flex-wrap gap-3 lg:mb-10">
            {stats.slice(0, 4).map((s) => (
              <div key={s.label} className="min-w-[calc(50%-0.375rem)] flex-1 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 sm:min-w-0">
                <dt className="text-[12px] font-semibold text-white/65">{s.label}</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-xo-yellow lg:text-3xl">{fmt(s.value, s.decimals)}{s.suffix}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
          {reviews.map((r, i) => (
            <InView as="li" key={r.id} delay={(i % 3) * 0.06} className={i >= 3 ? "w-[84%] shrink-0 snap-start sm:w-[60%] lg:hidden" : "w-[84%] shrink-0 snap-start sm:w-[60%] lg:w-auto"}>
              <figure className="flex h-full flex-col rounded-[1.25rem] bg-white p-5 text-xo-navy lg:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-xo-yellow" role="img" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, k) => <Star key={k} className="size-4" fill={k < r.rating ? "currentColor" : "none"} strokeWidth={k < r.rating ? 0 : 1.8} />)}
                  </div>
                  <Quote className="size-7 text-xo-coral/25" fill="currentColor" strokeWidth={0} />
                </div>
                <blockquote className="mt-3 flex-1 text-[14.5px] leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-xo-line pt-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-xo-coral-50 font-extrabold text-xo-coral-600">{r.name[0]}</span>
                  <span className="min-w-0 text-[13px]">
                    <span className="flex items-center gap-1 font-extrabold">{r.name}{r.verified && <BadgeCheck className="size-4 text-xo-teal-700" aria-label="Verified traveller" />}</span>
                    <span className="block truncate text-xo-navy-soft">{r.city} · <Link href={r.tripHref} className="font-semibold text-xo-coral-600 hover:underline">{r.trip}</Link>{r.travelled && ` · ${month.format(new Date(r.travelled))}`}</span>
                  </span>
                </figcaption>
              </figure>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
