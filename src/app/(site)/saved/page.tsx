import type { Metadata } from "next";
import { searchDestinations } from "@/lib/data/destinations";
import { SavedList } from "@/components/saved/saved-list";

export const metadata: Metadata = { title: "Saved", robots: { index: false, follow: true } };

/* Destinations hearted on this device. The list itself lives in localStorage,
   so the page ships the catalogue and the browser picks the saved ones. */
export default async function SavedPage() {
  const destinations = await searchDestinations();
  return (
    <div className="min-h-[60vh] bg-xo-bg">
      <div className="container-x py-8 lg:py-14">
        <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-xo-coral">Your shortlist</p>
        <h1 className="text-3xl font-extrabold text-xo-navy lg:text-5xl">Saved places</h1>
        <p className="mt-2 max-w-xl text-[15px] text-xo-navy-soft">Tap the heart on any destination to keep it here. Saved on this device only.</p>
        <SavedList destinations={destinations} />
      </div>
    </div>
  );
}
