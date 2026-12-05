import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Homepage section header: small coral eyebrow, bold navy title, optional "see all" link. */
export function SectionHeading({
  id, eyebrow, title, blurb, action, className, light = false,
}: { id: string; eyebrow?: string; title: string; blurb?: string; action?: { label: string; href: string }; className?: string; light?: boolean }) {
  return (
    <div className={cn("mb-4 flex items-end justify-between gap-4 lg:mb-7", className)}>
      <div className="min-w-0">
        {eyebrow && <p className={cn("mb-1 text-[11px] font-extrabold uppercase tracking-[0.18em] lg:mb-2 lg:text-xs", light ? "text-xo-yellow" : "text-xo-coral")}>{eyebrow}</p>}
        <h2 id={id} className={cn("text-[1.45rem] font-extrabold tracking-[-0.025em] sm:text-3xl lg:text-[2.4rem]", light ? "text-white" : "text-xo-navy")}>{title}</h2>
        {blurb && <p className={cn("mt-1.5 hidden max-w-xl text-[15px] sm:block", light ? "text-white/80" : "text-xo-navy-soft")}>{blurb}</p>}
      </div>
      {action && (
        <Link href={action.href} className={cn("group inline-flex shrink-0 items-center gap-1 rounded-pill py-2 text-[13px] font-bold lg:border lg:px-4 lg:text-sm", light ? "text-white lg:border-white/40 lg:hover:bg-white/10" : "text-xo-coral-600 lg:border-xo-line lg:bg-white lg:text-xo-navy lg:hover:border-xo-navy")}>
          <span className="lg:hidden">See all</span><span className="hidden lg:inline">{action.label}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.4} />
        </Link>
      )}
    </div>
  );
}
