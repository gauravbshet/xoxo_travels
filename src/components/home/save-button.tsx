"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";
import { toggleSaved, useSaved } from "@/lib/saved";

/** Heart toggle for a destination. Saved list lives in this browser only (see lib/saved.ts). */
export function SaveButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const on = useSaved().includes(slug);
  return (
    <motion.button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaved(slug); }}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from saved` : `Save ${name}`}
      whileTap={{ scale: 0.8 }}
      className={cn("grid size-10 place-items-center rounded-full bg-white/90 text-xo-navy shadow-tile backdrop-blur-sm transition-colors hover:bg-white", className)}
    >
      <motion.span key={String(on)} initial={{ scale: on ? 0.5 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 15 }}>
        <Heart className={cn("size-[18px]", on && "text-xo-coral")} fill={on ? "currentColor" : "none"} strokeWidth={2.2} />
      </motion.span>
    </motion.button>
  );
}
