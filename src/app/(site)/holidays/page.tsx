import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Suspense } from "react";
import { CardSkeleton, EmptyState, FilterDrawer, PageHeader, ResultsBar, type FilterGroup } from "@/components/ui";
import { PackageCard } from "@/components/packages/package-card";
import { searchPackages, type PackageFilters } from "@/lib/data/packages";
import type { Region, Theme } from "@/lib/types";

export const metadata: Metadata = pageMeta({ title: "Holiday packages", description: "Flights, stays and sightseeing bundled. Filter by place, theme or budget, compare side by side, and book in minutes.", path: "/holidays" });

const REGIONS: Region[] = ["domestic", "international"];
const THEMES: Theme[] = ["honeymoon", "family", "adventure", "beach", "luxury", "budget", "culture"];
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

const FILTER_GROUPS: FilterGroup[] = [
  { key: "region", label: "Region", options: [{ label: "All" }, { label: "India", value: "domestic" }, { label: "International", value: "international" }] },
  { key: "theme", label: "Package type", options: [{ label: "Any" }, ...THEMES.map((t) => ({ label: t[0].toUpperCase() + t.slice(1), value: t }))] },
  { key: "duration", label: "Duration", options: [{ label: "Any" }, { label: "Weekend (≤3N)", value: "weekend" }, { label: "4–6 nights", value: "short" }, { label: "7+ nights", value: "long" }] },
  { key: "budget", label: "Budget (per person)", options: [{ label: "Any" }, { label: "Under ₹20,000", value: "-20000" }, { label: "₹20,000 – ₹50,000", value: "20000-50000" }, { label: "₹50,000 – ₹1,00,000", value: "50000-100000" }, { label: "₹1,00,000+", value: "100000-" }] },
];

export default function HolidaysPage({ searchParams }: PageProps<"/holidays">) {
  return (
    <div className="container-x py-10 sm:py-14">
      <PageHeader eyebrow="Holidays" title="Holiday packages" blurb="Everything bundled, nothing hidden. Filter by place, theme or budget." />
      <Suspense fallback={<Grid>{Array.from({ length: 8 }).map((_, i) => <li key={i}><CardSkeleton /></li>)}</Grid>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/holidays">["searchParams"] }) {
  const sp = await searchParams;
  const f: PackageFilters = {
    destination: str(sp.destination),
    region: REGIONS.find((r) => r === sp.region),
    theme: THEMES.find((t) => t === sp.theme),
    budget: str(sp.budget),
    duration: (["weekend", "short", "long"] as const).find((d) => d === sp.duration),
    sort: (["popular", "price-asc", "price-desc", "rating"] as const).find((s) => s === sp.sort),
  };
  const results = await searchPackages(f);

  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (typeof v === "string" && v) params.set(k, v);
  const filterBaseParams = new URLSearchParams(params);
  for (const g of FILTER_GROUPS) filterBaseParams.delete(g.key);

  return (
    <>
      <ResultsBar
        count={results.length} noun={["package", "packages"]} query={f.destination}
        activeCount={[f.region, f.theme, f.duration, f.budget].filter(Boolean).length}
        clearHref={f.destination ? `/holidays?destination=${encodeURIComponent(f.destination)}` : "/holidays"}
        filters={<FilterDrawer base="/holidays" params={filterBaseParams} groups={FILTER_GROUPS}
          current={{ region: f.region, theme: f.theme, duration: f.duration, budget: f.budget }} />}
        sort={{ param: "sort", base: "/holidays", params, current: f.sort === "popular" ? undefined : f.sort,
          options: [{ label: "Popular" }, { label: "Price: low to high", value: "price-asc" }, { label: "Price: high to low", value: "price-desc" }, { label: "Top rated", value: "rating" }] }}
      />

      {results.length === 0 ? (
        <EmptyState title="No packages match these filters" blurb="Widen the budget or clear a filter to see more." action={{ label: "Clear all filters", href: "/holidays" }} />
      ) : (
        <Grid>{results.map((p, i) => <li key={p.id}><PackageCard p={p} priority={i < 4} layout="list" /></li>)}</Grid>
      )}
    </>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">{children}</ul>;
}
