import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";
import { Collapsible } from "./ui";

/* Filters for the matches grid. Plain links, so every filter state has a URL
   and works without JavaScript. Gender and distance run in the query; the rest
   narrow the list that comes back. */

export type MatchFilterState = { trip?: string; gender?: "female" | "male"; km?: number; days?: number; si?: boolean; sl?: boolean };

export function filterHref(s: MatchFilterState, change: Partial<MatchFilterState>) {
  const n = { ...s, ...change };
  const p = new URLSearchParams();
  if (n.trip) p.set("trip", n.trip);
  if (n.gender) p.set("gender", n.gender);
  if (n.km) p.set("km", String(n.km));
  if (n.days) p.set("days", String(n.days));
  if (n.si) p.set("si", "1");
  if (n.sl) p.set("sl", "1");
  const q = p.toString();
  return `/partners${q ? `?${q}` : ""}`;
}

function Chip({ href, on, children }: { href: string; on: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} scroll={false} aria-current={on ? "true" : undefined}
      className={cn(
        "inline-flex h-9 shrink-0 items-center rounded-pill px-3.5 text-sm font-semibold transition-colors",
        on ? "bg-ink text-white" : "bg-cream-deep/70 text-ink-soft hover:bg-cream-deep hover:text-ink",
      )}>
      {children}
    </Link>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="min-w-0">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-mute">{label}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

export function MatchFilters({ s, radiusKm }: { s: MatchFilterState; radiusKm: number }) {
  const more = [s.km, s.days, s.si, s.sl].filter(Boolean).length;
  const kms = [10, 50, 100].filter((k) => k < radiusKm);
  return (
    <div className="space-y-3">
      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label="Show">
        <Chip href={filterHref(s, { gender: undefined })} on={!s.gender}>Everyone</Chip>
        <Chip href={filterHref(s, { gender: "female" })} on={s.gender === "female"}>Women only</Chip>
        <Chip href={filterHref(s, { gender: "male" })} on={s.gender === "male"}>Men only</Chip>
      </div>
      <Collapsible
        defaultOpen={more > 0}
        summary={<span className="flex items-center gap-2 font-semibold text-ink"><SlidersHorizontal className="size-4" aria-hidden="true" /> More filters{more ? <span className="rounded-pill bg-ink px-2 text-xs text-white">{more}</span> : null}</span>}
      >
        <div className="grid gap-5 rounded-lg bg-paper p-4 shadow-card sm:grid-cols-2 lg:p-5 2xl:grid-cols-4">
          <Group label="Distance">
            <Chip href={filterHref(s, { km: undefined })} on={!s.km}>Any ({radiusKm} km)</Chip>
            {kms.map((k) => <Chip key={k} href={filterHref(s, { km: k })} on={s.km === k}>{k} km</Chip>)}
          </Group>
          <Group label="Days together">
            <Chip href={filterHref(s, { days: undefined })} on={!s.days}>Any overlap</Chip>
            <Chip href={filterHref(s, { days: 3 })} on={s.days === 3}>3+ days</Chip>
            <Chip href={filterHref(s, { days: 7 })} on={s.days === 7}>7+ days</Chip>
          </Group>
          <Group label="Interests">
            <Chip href={filterHref(s, { si: !s.si })} on={Boolean(s.si)}>{s.si ? "✓ " : ""}Shared interests</Chip>
          </Group>
          <Group label="Languages">
            <Chip href={filterHref(s, { sl: !s.sl })} on={Boolean(s.sl)}>{s.sl ? "✓ " : ""}Speaks my language</Chip>
          </Group>
        </div>
      </Collapsible>
    </div>
  );
}
