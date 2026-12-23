"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/cn";

export type FilterGroup = { key: string; label: string; options: { label: string; value?: string }[] };

/* Filter icon that opens a panel (dropdown on desktop, bottom sheet on
   mobile) holding every filter group. Selections are local until Apply
   navigates to the built URL, so one tap doesn't reload results per chip. */
export function FilterDrawer({ base, params, groups, current }: {
  base: string; params: URLSearchParams; groups: FilterGroup[]; current: Record<string, string | undefined>;
}) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(current);
  const activeCount = Object.values(current).filter(Boolean).length;

  React.useEffect(() => {
    if (!open) return;
    setPending(current);
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const apply = () => {
    const next = new URLSearchParams(params);
    for (const g of groups) {
      const v = pending[g.key];
      if (v) next.set(g.key, v); else next.delete(g.key);
    }
    router.push(`${base}${next.size ? `?${next}` : ""}`, { scroll: false });
    setOpen(false);
  };

  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}
        className="inline-flex h-9 items-center gap-2 rounded-pill border border-line bg-paper px-3.5 text-sm font-semibold text-ink-soft shadow-sm transition-colors duration-fast hover:border-sky-500 hover:text-sky-700">
        <SlidersHorizontal className="size-4" />
        Filters
        {activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-sky-600 text-[11px] font-bold text-white">{activeCount}</span>}
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} aria-hidden="true" className="fixed inset-0 z-40 bg-ink/40" />
          <div role="dialog" aria-modal="true" aria-label="Filters"
            className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-line bg-paper shadow-panel sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:top-[calc(100%+0.5rem)] sm:max-h-[32rem] sm:w-[24rem] sm:rounded-xl sm:border sm:shadow-card-hover">
            <div className="flex items-center justify-between border-b border-line/70 px-4 py-3 sm:px-5">
              <h2 className="text-sm font-bold uppercase tracking-[0.1em] text-ink">Filters</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close filters" className="grid size-8 place-items-center rounded-full text-ink-mute hover:bg-cream-deep hover:text-ink">
                <X className="size-4" />
              </button>
            </div>

            <div className="divide-y divide-line/70 px-4 sm:px-5">
              {groups.map((g) => (
                <div key={g.key} className="py-3.5">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-mute">{g.label}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {g.options.map((o) => {
                      const active = (pending[g.key] ?? undefined) === o.value;
                      return (
                        <button key={o.label} type="button" aria-pressed={active}
                          onClick={() => setPending((p) => ({ ...p, [g.key]: o.value }))}
                          className={cn("inline-flex h-8 items-center whitespace-nowrap rounded-pill px-3.5 text-[13px] font-semibold transition-colors duration-fast",
                            active ? "bg-sky-600 text-white shadow-sm" : "bg-cream-deep/70 text-ink-soft hover:bg-sky-50 hover:text-sky-700")}>
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line/70 p-4 sm:px-5" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
              <button type="button" onClick={() => setPending({})} className="text-sm font-semibold text-ink-soft hover:text-ink">Clear all</button>
              <button type="button" onClick={apply} className="flex-1 rounded-pill bg-sky-600 py-2.5 text-sm font-bold text-white hover:bg-sky-700 sm:flex-none sm:px-6">Apply filters</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
