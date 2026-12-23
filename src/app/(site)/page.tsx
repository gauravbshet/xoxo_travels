import { pageMeta } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";
import { site } from "@/config/site";
import { DesktopHero } from "@/components/home/desktop-hero";
import { MobileHero } from "@/components/home/mobile-hero";
import { ServiceHighlights } from "@/components/home/service-highlights";
import { OffersSection } from "@/components/home/offers-section";
import { DestinationGrid } from "@/components/home/destination-grid";
import { TravelPartnerBanner } from "@/components/home/travel-partner-banner";
import { GroupTrips } from "@/components/home/group-trips";
import { HolidayPackages } from "@/components/home/holiday-packages";
import { SeasonalOffers } from "@/components/home/seasonal-offers";
import { TravelStories } from "@/components/home/travel-stories";
import { CustomerReviews } from "@/components/home/customer-reviews";

export const metadata = pageMeta({
  title: "XOXO Travels — Holiday packages, group trips & travel partners",
  description: "Holiday packages, fixed-date group trips and travelers heading your way. Domestic and international trips from ₹12,999, booked in minutes.",
  path: "/",
  absoluteTitle: true,
});

/* TravelAgency structured data for search results. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/opengraph-image`,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: site.address.split(",")[0], addressRegion: "Karnataka", addressCountry: "IN" },
  priceRange: "₹₹",
  sameAs: [site.social.instagram, site.social.facebook, site.social.youtube],
};

/* Desktop (≥1024px) and mobile get separate hero compositions; the sections
   below adapt their own layout (grid on desktop, swipe rows on mobile). */
export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-xo-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <DesktopHero />
      <MobileHero />
      <ServiceHighlights />
      <OffersSection />
      <DestinationGrid />
      <TravelPartnerBanner />
      <GroupTrips />
      <HolidayPackages />
      <SeasonalOffers />
      <TravelStories />
      <CustomerReviews />
    </div>
  );
}
