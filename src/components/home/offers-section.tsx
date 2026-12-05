import { searchPackages } from "@/lib/data/packages";
import type { Package } from "@/lib/types";
import { OffersCarousel, type Campaign } from "./offers-carousel";
import { SectionHeading } from "./section-heading";

/* Campaign banners. The artwork is fixed, but every number on it (from-price,
   "up to X% off", package count) is computed from live packages, and a
   campaign without packages is left out rather than advertised. */

const DEFS: { id: Campaign["id"]; match: (p: Package) => boolean; href: string }[] = [
  { id: "bali", match: (p) => p.destinationSlug === "bali", href: "/holidays?destination=Bali" },
  { id: "kashmir", match: (p) => p.destinationSlug === "kashmir", href: "/holidays?destination=Kashmir" },
  { id: "thailand", match: (p) => p.destinationSlug === "thailand", href: "/holidays?destination=Thailand" },
  { id: "weekend", match: (p) => p.nights <= 3, href: "/holidays?duration=weekend" },
];

export async function OffersSection() {
  const packages = await searchPackages();
  const campaigns: Campaign[] = DEFS.flatMap(({ id, match, href }) => {
    const list = packages.filter(match);
    if (!list.length) return [];
    const cheapest = list.reduce((a, b) => (b.price < a.price ? b : a));
    const maxOff = Math.max(0, ...list.map((p) => (p.listPrice && p.listPrice > p.price ? Math.floor(((p.listPrice - p.price) / p.listPrice) * 100) : 0)));
    return [{ id, href, fromPrice: cheapest.price, nights: cheapest.nights, maxOff, count: list.length }];
  });
  if (!campaigns.length) return null;

  return (
    <section aria-labelledby="offers-heading" className="pt-10 lg:pt-16">
      <div className="container-x">
        <SectionHeading id="offers-heading" eyebrow="Offers for you" title="Trips worth packing for" action={{ label: "All offers", href: "/offers" }} />
      </div>
      <OffersCarousel campaigns={campaigns} />
    </section>
  );
}
