import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { Check, CircleAlert, Compass, SearchX } from "lucide-react";
import { Button, Skeleton } from "@/components/ui";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { DiscoverableToggle } from "@/components/partners/partner-buttons";
import { HubTabs } from "@/components/partners/hub-tabs";
import { MyTrips } from "@/components/partners/my-trips";
import { MatchFilters, filterHref, type MatchFilterState } from "@/components/partners/match-filters";
import { NearbyPartners } from "@/components/partners/nearby";
import { parseFilters } from "@/lib/nearby-filters";
import { PartnerCard } from "@/components/partners/partner-card";
import type { TripInitial } from "@/components/partners/trip-form";
import { clerkEnabled } from "@/lib/auth/config";
import { getCurrentUser } from "@/lib/auth/current-user";
import { acceptPath } from "@/config/terms";
import { termsState } from "@/lib/terms";
import { db } from "@/lib/db";
import { findMatches, hubCounts, myTrips, partnerStatus } from "@/lib/partners";
import { partners as rules } from "@/config/partners";
import { profile as profileRules } from "@/config/profile";
import { formatDateRange } from "@/lib/format";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = { ...pageMeta({ title: "Find a travel partner", description: "Meet travelers heading to the same place on the same dates, within 200 km of you.", path: "/partners" }), robots: { index: false } };

const requiredFields: { key: string; label: string }[] = [
  { key: "displayName", label: "Display name" }, ...(profileRules.partnerPhotoRequired ? [{ key: "photo", label: "Profile photo" }] : []), { key: "city", label: "Home city" },
  { key: "dateOfBirth", label: "Date of birth" }, { key: "gender", label: "Gender" },
];

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const date = (v: string | undefined) => (v && ISO.test(v) ? v : undefined);

export default function PartnersPage({ searchParams }: PageProps<"/partners">) {
  if (!clerkEnabled) return <PagePlaceholder title="Find a travel partner" blurb="Add your Clerk keys to sign in and use Find a Partner." step="setup" />;
  return (
    <div className="container-x animate-page-in py-6 sm:py-10">
      <Suspense fallback={<PageSkeleton />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Content({ searchParams }: { searchParams: PageProps<"/partners">["searchParams"] }) {
  // Per-request page: today's date, your trips and matches are never prerendered.
  await connection();
  const [sp, user] = await Promise.all([searchParams, getCurrentUser()]);
  if (!db) return <Notice title="Find a Partner is offline" blurb="The database isn't connected, so trips and travellers can't load. Try again in a minute." />;
  if (!user) return <Notice title="Sign in to find a travel partner" blurb="Your trips, matches and chats are private to your account." action={{ label: "Sign in", href: "/sign-in?redirect_url=/partners" }} />;
  // shortcut: comes back to /partners without its filters, fine for a one-time step.
  if ((await termsState(user.id)) !== "ok") redirect(acceptPath("/partners"));

  const today = new Date().toISOString().slice(0, 10);
  const [status, counts, destinationRows] = await Promise.all([
    partnerStatus(user.id),
    hubCounts(user.id),
    db.destination.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  // Destination and dates from an older ?dest=&from=&to= link; they only prefill "Add a trip".
  const q = { dest: one(sp.dest)?.trim().slice(0, 60) || undefined, from: date(one(sp.from)), to: date(one(sp.to)) };
  const head = (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <HubTabs counts={counts} />
      <p className="hidden text-sm text-ink-soft sm:block">Same place, same dates, within {rules.radiusKm} km of you.</p>
    </div>
  );

  if (!status.ready) {
    return (
      <>
        {head}
        <Onboarding missing={status.missing} discoverable={status.discoverable} />
      </>
    );
  }

  const trips = await myTrips(user.id);

  // A ?dest= link picks your trip to that place; with none, "Add a trip" opens filled in.
  let selected = trips.find((t) => t.id === one(sp.trip));
  let prefill: TripInitial | undefined;
  if (!selected && q.dest) {
    const want = q.dest.toLowerCase();
    selected = trips.find((t) => t.destination.toLowerCase() === want) ?? trips.find((t) => t.destination.toLowerCase().includes(want));
    if (!selected) {
      const catalogue = destinationRows.find((d) => d.name.toLowerCase() === want);
      prefill = { destinationId: catalogue?.id, destinationText: catalogue ? undefined : q.dest, startDate: q.from && q.from >= today ? q.from : undefined, endDate: q.to && q.to >= today ? q.to : undefined };
    }
  }
  selected ??= trips[0];

  const gender = one(sp.gender);
  const km = Number(one(sp.km));
  const days = Number(one(sp.days));
  const f: MatchFilterState = {
    trip: selected?.id,
    gender: gender === "female" || gender === "male" ? gender : undefined,
    km: [10, 50, 100].includes(km) && km < rules.radiusKm ? km : undefined,
    days: days === 3 || days === 7 ? days : undefined,
    si: one(sp.si) === "1",
    sl: one(sp.sl) === "1",
  };

  const nearby = parseFilters(Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, one(v)])));

  return (
    <>
      {head}
      <NearbyPartners initial={nearby} initialCity={one(sp.nloc)} />
      <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[minmax(0,30fr)_minmax(0,70fr)] lg:gap-8 xl:grid-cols-[minmax(19rem,28fr)_minmax(0,72fr)]">
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:self-start" aria-label="Your trips">
          <MyTrips
            key={prefill ? `prefill-${q.dest}-${q.from}-${q.to}` : "trips"}
            trips={trips} selectedId={selected?.id} destinations={destinationRows} minDate={today} today={today}
            maxTrips={rules.maxActiveTrips} prefill={prefill}
          />
          <div className="hidden rounded-lg bg-paper p-4 shadow-card sm:p-5 lg:block"><DiscoverableToggle on canEnable /></div>
        </aside>

        <section aria-labelledby="matches-h" className="min-w-0">
          {prefill && (
            <p role="status" className="mb-4 flex items-start gap-2 rounded-md bg-coral-50 px-4 py-3 text-sm text-coral-700">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>You don&apos;t have a trip to <strong>{q.dest}</strong> yet. Save it under <strong>My trips</strong> to see who&apos;s going.</span>
            </p>
          )}
          {selected ? (
            <Suspense key={JSON.stringify(f)} fallback={<MatchesSkeleton />}>
              <Matches userId={user.id} f={f} destination={selected.destination} start={selected.startDate} end={selected.endDate} />
            </Suspense>
          ) : (
            <Empty icon={Compass} title="Where are you headed?" blurb="Add a trip with your destination and dates. We'll show travellers going to the same place at the same time." />
          )}
        </section>
      </div>
      <div className="mt-6 rounded-lg bg-paper p-4 shadow-card lg:hidden"><DiscoverableToggle on canEnable /></div>
    </>
  );
}

async function Matches({ userId, f, destination, start, end }: { userId: string; f: MatchFilterState; destination: string; start: string; end: string }) {
  let all;
  try {
    all = await findMatches(userId, f.trip!, { gender: f.gender, maxKm: f.km });
  } catch (e) {
    console.error("[partners] matching failed:", e instanceof Error ? e.message : e);
    return (
      <>
        <MatchesHeading destination={destination} start={start} end={end} count={null} />
        <Empty icon={CircleAlert} title="We couldn't load travellers" blurb="Something went wrong on our side. Reload the page to try again." action={{ label: "Reload", href: filterHref(f, {}) }} />
      </>
    );
  }
  const matches = (all ?? []).filter((m) =>
    (!f.days || (m.togetherDays ?? 0) >= f.days) && (!f.si || m.sharedInterests.length > 0) && (!f.sl || m.sharedLanguages.length > 0));
  const filtered = Boolean(f.gender || f.km || f.days || f.si || f.sl);

  return (
    <>
      <MatchesHeading destination={destination} start={start} end={end} count={matches.length} />
      <div className="mb-5"><MatchFilters s={f} radiusKm={rules.radiusKm} /></div>
      {matches.length === 0 ? (
        filtered ? (
          <Empty icon={SearchX} title="No one matches these filters" blurb="Try a wider distance or fewer filters." action={{ label: "Clear filters", href: filterHref({ trip: f.trip }, {}) }} />
        ) : (
          <Empty icon={Compass} title={`No travellers for ${destination} yet`} blurb="New travellers add trips every day. Check back soon, or try wider dates." />
        )
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
          {matches.map((m) => <li key={m.userId} className="min-w-0"><PartnerCard m={m} /></li>)}
        </ul>
      )}
    </>
  );
}

function MatchesHeading({ destination, start, end, count }: { destination: string; start: string; end: string; count: number | null }) {
  return (
    <header className="mb-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-700">Discover</p>
      <h2 id="matches-h" className="mt-1 text-balance text-2xl sm:text-3xl">Travellers going to {destination}</h2>
      <p className="mt-1 text-ink-soft">
        {formatDateRange(start, end)}
        {count !== null && <> · <span className="font-semibold text-ink">{count} {count === 1 ? "traveller" : "travellers"}</span></>}
      </p>
    </header>
  );
}

function Onboarding({ missing, discoverable }: { missing: string[]; discoverable: boolean }) {
  const steps = [
    ...requiredFields.map((r) => ({ label: r.label, done: !missing.includes(r.key) })),
    { label: "Show me in Find a Partner", done: discoverable },
  ];
  const left = steps.filter((s) => !s.done).length;
  return (
    <section className="mx-auto mt-8 max-w-2xl rounded-lg bg-paper p-6 shadow-card sm:p-8" aria-labelledby="onboard-h">
      <h2 id="onboard-h" className="text-2xl">Before you meet anyone</h2>
      <p className="mt-2 text-ink-soft">Travellers see your photo, name, age and city before they say yes. {left === 1 ? "One step" : `${left} steps`} left.</p>
      <ol className="mt-5 grid gap-2 sm:grid-cols-2">
        {steps.map((s) => (
          <li key={s.label} className="flex items-center gap-2.5 text-[15px]">
            <span className={`grid size-6 shrink-0 place-items-center rounded-pill ${s.done ? "bg-leaf-600 text-white" : "border-2 border-line"}`}>{s.done && <Check className="size-3.5" aria-hidden="true" />}</span>
            <span className={s.done ? "text-ink-soft line-through decoration-ink-mute/50" : "font-semibold text-ink"}>{s.label}<span className="sr-only">{s.done ? " (done)" : " (to do)"}</span></span>
          </li>
        ))}
      </ol>
      <div className="mt-6 border-t border-line/70 pt-5">
        {missing.length > 0 ? <Button href="/account/profile">Finish my profile</Button> : <DiscoverableToggle on={discoverable} canEnable />}
      </div>
    </section>
  );
}

function Empty({ icon: Icon, title, blurb, action }: { icon: typeof Compass; title: string; blurb: string; action?: { label: string; href: string } }) {
  return (
    <div className="rounded-lg bg-paper px-6 py-12 text-center shadow-card">
      <span className="mx-auto grid size-14 place-items-center rounded-pill bg-sky-50 text-sky-700"><Icon className="size-6" aria-hidden="true" /></span>
      <h3 className="mt-4 text-xl">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-ink-soft">{blurb}</p>
      {action && <Link href={action.href} className="mt-5 inline-flex h-11 items-center rounded-pill bg-ink px-5 text-sm font-semibold text-white hover:bg-ink/90">{action.label}</Link>}
    </div>
  );
}

function Notice({ title, blurb, action }: { title: string; blurb: string; action?: { label: string; href: string } }) {
  return <div className="mx-auto max-w-xl py-10"><Empty icon={Compass} title={title} blurb={blurb} action={action} /></div>;
}

function MatchesSkeleton() {
  return (
    <div aria-hidden="true">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-2 h-9 w-72 max-w-full" />
      <Skeleton className="mt-2 h-5 w-48" />
      <div className="mt-5 flex gap-2">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-9 w-24 rounded-pill" />)}</div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="overflow-hidden rounded-lg bg-paper shadow-card">
            <Skeleton className="aspect-[4/3] rounded-none" />
            <div className="space-y-3 p-5"><Skeleton className="h-12" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-6 w-3/5" /><Skeleton className="h-11 rounded-pill" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading Find a Partner">
      <Skeleton className="mb-5 h-12 w-full rounded-pill sm:w-96" />
      <Skeleton className="h-72 rounded-xl sm:h-64" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,30fr)_minmax(0,70fr)]">
        <Skeleton className="hidden h-96 rounded-lg lg:block" />
        <MatchesSkeleton />
      </div>
    </div>
  );
}
