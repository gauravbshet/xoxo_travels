import { CalendarDays, MapPin, Search } from "lucide-react";

/* Compact intro for Find a Partner. The search is a plain GET form: it picks the
   matching trip if you have one, or pre-fills "Add a trip" if you don't. Matching
   itself always runs from a saved trip (it needs your dates and location). */

const field = "h-12 w-full rounded-md bg-transparent pl-10 pr-3 text-[15px] text-ink placeholder:text-ink-mute focus:outline-none";

export function PartnersHero({ destinations, values, minDate, children }: {
  destinations: string[];
  values: { dest?: string; from?: string; to?: string };
  minDate: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden rounded-xl bg-sky-700 px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10">
      <RouteArt />
      <div className="relative max-w-3xl">
        <p className="mb-2 inline-flex items-center gap-1.5 rounded-pill bg-white/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white/90">
          Find a travel partner
        </p>
        <h1 className="text-balance text-3xl text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">Find your next travel companion</h1>
        <p className="mt-3 max-w-2xl text-[15px] text-white/85 sm:text-base">
          Explore new destinations, meet like-minded travellers and make every journey unforgettable.
        </p>
      </div>

      <form action="/partners" method="get" role="search" aria-label="Find travellers by destination and dates"
        className="relative mt-6 grid gap-1 rounded-lg bg-paper p-1.5 text-ink shadow-panel sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-center">
        <label className="relative block rounded-md sm:col-span-2 lg:col-span-1">
          <span className="sr-only">Destination</span>
          <MapPin className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-xo-coral" aria-hidden="true" />
          <input name="dest" list="partner-destinations" defaultValue={values.dest} placeholder="Where are you going?" autoComplete="off" maxLength={60} className={field} />
          <datalist id="partner-destinations">{destinations.map((d) => <option key={d} value={d} />)}</datalist>
        </label>
        <DateField name="from" label="From" value={values.from} min={minDate} />
        <DateField name="to" label="To" value={values.to} min={minDate} />
        <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-xo-coral px-6 text-[15px] font-bold text-white transition-colors hover:bg-xo-coral-600 active:scale-[0.98] sm:col-span-2 lg:col-span-1">
          <Search className="size-4" aria-hidden="true" /> Discover
        </button>
      </form>
      {children}
    </section>
  );
}

function DateField({ name, label, value, min }: { name: string; label: string; value?: string; min: string }) {
  return (
    <label className="relative block rounded-md border-line/70 sm:border-l lg:border-l">
      <span className="sr-only">{label}</span>
      <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink-mute" aria-hidden="true" />
      <span className="pointer-events-none absolute left-10 top-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-mute">{label}</span>
      <input type="date" name={name} defaultValue={value} min={min} className={`${field} pt-3.5 text-sm`} />
    </label>
  );
}

/** A dotted flight path and two pins: quiet, decorative, hidden from screen readers. */
function RouteArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 420 220" className="pointer-events-none absolute -right-10 -top-6 hidden h-[260px] w-auto text-white/25 md:block" fill="none">
      <path d="M30 190 C 120 60, 260 40, 380 70" stroke="currentColor" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="30" cy="190" r="7" fill="currentColor" />
      <circle cx="380" cy="70" r="11" stroke="currentColor" strokeWidth="2" />
      <circle cx="380" cy="70" r="4" fill="currentColor" />
      <path d="M214 74 l22 -6 -6 22 -5 -8 -11 -8 z" fill="currentColor" />
    </svg>
  );
}
