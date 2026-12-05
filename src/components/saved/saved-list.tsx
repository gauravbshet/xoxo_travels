"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useSaved } from "@/lib/saved";
import { formatINR } from "@/lib/format";
import type { Destination } from "@/lib/types";
import { SaveButton } from "@/components/home/save-button";

export function SavedList({ destinations }: { destinations: Destination[] }) {
  const saved = useSaved();
  const bySlug = new Map(destinations.map((d) => [d.slug, d]));
  const list = saved.map((s) => bySlug.get(s)).filter((d): d is Destination => Boolean(d));

  if (!list.length) {
    return (
      <div className="mt-8 grid place-items-center rounded-3xl border-2 border-dashed border-xo-line bg-white px-6 py-14 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-xo-coral-50 text-xo-coral"><Heart className="size-7" /></span>
        <p className="mt-4 text-lg font-extrabold text-xo-navy">Nothing saved yet</p>
        <p className="mt-1 max-w-xs text-sm text-xo-navy-soft">Browse destinations and tap the heart on the ones you like.</p>
        <Link href="/destinations" className="mt-5 inline-flex h-11 items-center rounded-pill bg-xo-coral px-6 font-bold text-white hover:bg-xo-coral-600">Explore destinations</Link>
      </div>
    );
  }

  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {list.map((d) => (
        <li key={d.slug} className="relative">
          <Link href={`/destinations/${d.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-xo-navy shadow-tile">
            <Image src={d.image.src} alt={d.image.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(38_55_70/0.9))]" />
            <div className="absolute inset-x-3 bottom-3 text-white">
              <p className="font-display text-xl font-extrabold">{d.name}</p>
              <p className="text-[12px] text-white/80">{d.fromPrice !== null ? `from ${formatINR(d.fromPrice)}` : d.area}</p>
            </div>
          </Link>
          <SaveButton slug={d.slug} name={d.name} className="absolute right-2.5 top-2.5 size-9" />
        </li>
      ))}
    </ul>
  );
}
