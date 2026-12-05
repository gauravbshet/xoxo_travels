/* Homepage photography (Unsplash, free licence). Desktop and mobile get
   different photos or crops so each layout is composed for its own frame.
   Swap for licensed/original images before launch; keep the same shape. */

const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type Shot = { src: string; alt: string; position?: string };

export const heroShots = {
  desktop: { src: u("photo-1503220317375-aaad61436b1b", 2400), alt: "Backpacker with a coral rucksack looking across a mountain lake", position: "70% 40%" },
  mobile: { src: u("photo-1501555088652-021faa106b9b", 1200), alt: "Traveller with a yellow backpack walking into a green mountain valley", position: "50% 60%" },
} satisfies Record<string, Shot>;

export const partnerShots = {
  desktop: { src: u("photo-1539635278303-d4002c07eae3", 1600), alt: "Four friends with backpacks laughing together on a mountain trail", position: "50% 45%" },
  mobile: { src: u("photo-1539635278303-d4002c07eae3", 900), alt: "Four friends with backpacks laughing together on a mountain trail", position: "38% 50%" },
} satisfies Record<string, Shot>;

/** Promo campaign artwork, keyed by campaign id (see components/home/offers-section.tsx). */
export const campaignShots: Record<"bali" | "kashmir" | "thailand" | "weekend", { desktop: Shot; mobile: Shot }> = {
  bali: {
    desktop: { src: u("photo-1537953773345-d172ccf13cf1", 1800), alt: "Traveller standing between the split gates of a Balinese temple, reflected in still water", position: "50% 40%" },
    mobile: { src: u("photo-1537996194471-e657df975ab4", 900), alt: "Bali rice terraces and palm trees", position: "50% 50%" },
  },
  kashmir: {
    desktop: { src: u("photo-1605649487212-47bdab064df7", 1800), alt: "Snow-covered Himalayan peaks above a pine forest", position: "50% 35%" },
    mobile: { src: u("photo-1626621341517-bbf3d9990a23", 900), alt: "Trekkers walking up a snowy ridge under winter clouds", position: "50% 60%" },
  },
  thailand: {
    desktop: { src: u("photo-1528181304800-259b08848526", 1800), alt: "Golden Thai temple spires under a bright blue sky", position: "50% 40%" },
    mobile: { src: u("photo-1552733407-5d5c46c3bb3b", 900), alt: "Turquoise river winding through dense palm trees", position: "50% 55%" },
  },
  weekend: {
    desktop: { src: u("photo-1469854523086-cc02fe5d8800", 1800), alt: "Yellow camper van on an open desert highway", position: "50% 60%" },
    mobile: { src: u("photo-1507525428034-b723cf961d3e", 900), alt: "Calm beach with gentle waves at sunset", position: "50% 50%" },
  },
};
