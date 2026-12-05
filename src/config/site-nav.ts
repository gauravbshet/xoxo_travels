/* Navigation for the redesigned site chrome.
   Flights and Hotels open the matching tab of the homepage booking search
   (standalone flight/hotel booking is quote-only for now, see booking-search.tsx). */

export type ChromeLink = { label: string; short?: string; href: string; badge?: string };

export const desktopNav: ChromeLink[] = [
  { label: "Flights", href: "/#flights" },
  { label: "Hotels", href: "/#hotels" },
  { label: "Holiday Packages", short: "Holidays", href: "/holidays" },
  { label: "Explore Destinations", short: "Destinations", href: "/destinations" },
  { label: "Find Travel Partners", short: "Partners", href: "/partners", badge: "New" },
];

/** Everything else, for the mobile menu drawer. */
export const drawerNav: ChromeLink[] = [
  { label: "Holiday packages", href: "/holidays" },
  { label: "Group trips", href: "/group-trips" },
  { label: "Destinations", href: "/destinations" },
  { label: "Find travel partners", href: "/partners", badge: "New" },
  { label: "Offers & coupons", href: "/offers" },
  { label: "Visa assistance", href: "/visa" },
  { label: "Flights & hotels (quote)", href: "/#flights" },
  { label: "Help centre", href: "/support" },
];

/** Routes that have their own fixed bottom bar (booking boxes, checkout, chat).
    The app-style bottom nav steps aside there so the two never stack. */
export function hasOwnBottomBar(pathname: string) {
  return (
    /^\/holidays\/(?!compare$)[^/]+$/.test(pathname) ||
    /^\/group-trips\/[^/]+$/.test(pathname) ||
    pathname.startsWith("/checkout") ||
    /^\/chat\/[^/]+/.test(pathname)
  );
}
