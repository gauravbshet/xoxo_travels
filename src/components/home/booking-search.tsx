"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeftRight, BedDouble, CalendarDays, MapPin, MessageCircle, Plane, PlaneLanding, PlaneTakeoff, Search, TreePalm, Users, UsersRound, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";
import { popularDestinations } from "@/config/media";

/*
 * The homepage booking search. Holidays and Group Trips search the real
 * catalogue. Flights and Hotels aren't bookable online yet, so those tabs
 * collect the trip and hand it to our team as a quote request on WhatsApp,
 * saying so plainly instead of pretending to search.
 */

type TabId = "flights" | "hotels" | "holidays" | "group";
const TABS: { id: TabId; label: string; short: string; icon: LucideIcon; hash: string }[] = [
  { id: "flights", label: "Flights", short: "Flights", icon: Plane, hash: "#flights" },
  { id: "hotels", label: "Hotels", short: "Hotels", icon: BedDouble, hash: "#hotels" },
  { id: "holidays", label: "Holiday Packages", short: "Holidays", icon: TreePalm, hash: "#holidays" },
  { id: "group", label: "Group Trips", short: "Group Trips", icon: UsersRound, hash: "#group-trips" },
];

const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Chennai", "Hyderabad", "Kolkata", "Pune", "Ahmedabad", "Kochi", "Mangaluru", "Jaipur", "Goa"];

type Labels = { from: string; to: string; date: string; pax: string; cta: string; fromPh: string; toPh: string };
const LABELS: Record<TabId, Labels> = {
  flights: { from: "From", to: "To", date: "Departure", pax: "Travellers", cta: "Search", fromPh: "Leaving from", toPh: "Going to" },
  hotels: { from: "City or area", to: "Property type", date: "Check-in", pax: "Guests", cta: "Search", fromPh: "Where are you staying?", toPh: "" },
  holidays: { from: "From", to: "To", date: "Travel dates", pax: "Travellers", cta: "Search", fromPh: "Your city", toPh: "Goa, Bali, Kashmir…" },
  group: { from: "From", to: "To", date: "Travel dates", pax: "Travellers", cta: "Search", fromPh: "Your city", toPh: "Ladakh, Bali, Kerala…" },
};

type Quote = { kind: "flights" | "hotels"; text: string; to: string };

export function BookingSearch({ variant }: { variant: "desktop" | "mobile" }) {
  const router = useRouter();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [tab, setTab] = React.useState<TabId>("holidays");
  const [quote, setQuote] = React.useState<Quote | null>(null);
  const [from, setFrom] = React.useState("");
  const [to, setTo] = React.useState("");
  const uid = React.useId();
  const desktop = variant === "desktop";
  const L = LABELS[tab];

  // /#flights, /#hotels … (navbar links) open the matching tab.
  React.useEffect(() => {
    const sync = () => {
      const t = TABS.find((x) => x.hash === window.location.hash);
      if (!t) return;
      setTab(t.id); setQuote(null);
      const el = rootRef.current;
      if (el && el.offsetParent !== null) el.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const pick = (id: TabId) => { setTab(id); setQuote(null); };
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
    pick(next.id);
    document.getElementById(`${uid}-tab-${next.id}`)?.focus();
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const date = get("date"), pax = get("pax") || "2";

    if (tab === "holidays") {
      const p = new URLSearchParams();
      if (to) p.set("destination", to);
      if (pax) p.set("travelers", pax);
      router.push(`/holidays${p.size ? `?${p}` : ""}`);
      return;
    }
    if (tab === "group") {
      const p = new URLSearchParams();
      if (to) p.set("destination", to);
      if (date) p.set("month", date.slice(0, 7));
      router.push(`/group-trips${p.size ? `?${p}` : ""}`);
      return;
    }
    const when = date ? new Date(`${date}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "flexible dates";
    const text = tab === "flights"
      ? `Hi ${site.name}, please quote a flight: ${from || "my city"} → ${to || "anywhere"}, ${when}, ${pax} traveller${pax === "1" ? "" : "s"}.`
      : `Hi ${site.name}, please quote a hotel in ${from || "my destination"} (${get("stay") || "any type"}), check-in ${when}, ${pax} guest${pax === "1" ? "" : "s"}.`;
    setQuote({ kind: tab, text, to: tab === "flights" ? to : from });
  };

  const today = () => new Date().toISOString().slice(0, 10);
  const field = cn(
    "group relative flex min-w-0 flex-col justify-center rounded-xl border border-xo-line bg-white px-3.5 transition-colors focus-within:border-xo-coral focus-within:ring-4 focus-within:ring-xo-coral/12 hover:border-xo-navy/30",
    desktop ? "h-[68px]" : "h-[58px]",
  );
  const label = "flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-xo-navy-soft";
  const input = cn("w-full min-w-0 bg-transparent font-semibold text-xo-navy outline-none placeholder:font-medium placeholder:text-xo-navy-soft/70", desktop ? "mt-1 text-[16px]" : "mt-0.5 text-[15px]");

  return (
    <div ref={rootRef} className={cn("relative scroll-mt-24 rounded-[1.4rem] bg-white shadow-panel", desktop ? "p-3 pt-2" : "p-3")}>
      {/* Tabs */}
      <div role="tablist" aria-label="What would you like to book?" className={cn("flex", desktop ? "gap-1 border-b border-xo-line px-2" : "mb-3 grid grid-cols-4 gap-1 rounded-2xl bg-xo-bg p-1")}>
        {TABS.map((t, i) => {
          const on = t.id === tab;
          return (
            <button
              key={t.id} id={`${uid}-tab-${t.id}`} type="button" role="tab" aria-selected={on} aria-controls={`${uid}-panel`} tabIndex={on ? 0 : -1}
              onClick={() => pick(t.id)} onKeyDown={(e) => onTabKey(e, i)}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-2 font-bold transition-colors",
                desktop ? "h-14 px-4 text-[15px]" : "h-[54px] flex-col justify-center gap-1 rounded-xl px-1 text-[11.5px] leading-none",
                desktop ? (on ? "text-xo-coral" : "text-xo-navy-soft hover:text-xo-navy") : on ? "bg-xo-coral text-white shadow-[0_6px_14px_-8px_rgb(227_75_67/0.9)]" : "text-xo-navy-soft",
              )}
            >
              <t.icon className={desktop ? "size-[19px]" : "size-[18px]"} strokeWidth={2.2} />
              {desktop ? t.label : t.short}
              {desktop && on && <motion.span layoutId={`${uid}-ink`} className="absolute inset-x-3 -bottom-px h-[3px] rounded-t-full bg-xo-coral" />}
            </button>
          );
        })}
      </div>

      <form id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} onSubmit={submit}
        className={cn("grid gap-2.5", desktop ? "mt-3 grid-cols-[1fr_1fr_0.85fr_0.7fr_auto] items-stretch gap-3 px-1" : "grid-cols-2")}
      >
        {/* From / city */}
        <div className={cn(field, tab === "hotels" && !desktop && "col-span-2")}>
          <label htmlFor={`${uid}-from`} className={label}>{tab === "hotels" ? <MapPin className="size-3.5" /> : <PlaneTakeoff className="size-3.5" />}{L.from}</label>
          <input id={`${uid}-from`} name="from" value={from} onChange={(e) => setFrom(e.target.value)} list={tab === "hotels" ? `${uid}-dest` : `${uid}-cities`} placeholder={L.fromPh} autoComplete="off" className={cn(input, "[&::-webkit-calendar-picker-indicator]:hidden")} required={tab === "flights" || tab === "hotels"} />
        </div>

        {/* To / property type */}
        {tab === "hotels" ? (
          <div className={cn(field, !desktop && "hidden")}>
            <label htmlFor={`${uid}-stay`} className={label}><BedDouble className="size-3.5" />{L.to}</label>
            <select id={`${uid}-stay`} name="stay" defaultValue="" className={cn(input, "cursor-pointer appearance-none")}>
              <option value="">Any</option><option>Hotel</option><option>Resort</option><option>Homestay</option><option>Villa</option>
            </select>
          </div>
        ) : (
          <div className={cn(field, desktop && "pl-6")}>
            {tab === "flights" && (
              <button type="button" aria-label="Swap from and to" onClick={() => { setFrom(to); setTo(from); }}
                className={cn("absolute z-10 grid size-8 place-items-center rounded-full border border-xo-line bg-white text-xo-coral shadow-tile transition-transform hover:rotate-180", desktop ? "-left-[22px] top-1/2 -translate-y-1/2" : "-left-[21px] top-1/2 -translate-y-1/2 size-7")}>
                <ArrowLeftRight className="size-3.5" strokeWidth={2.5} />
              </button>
            )}
            <label htmlFor={`${uid}-to`} className={label}><PlaneLanding className="size-3.5" />{L.to}</label>
            <input id={`${uid}-to`} name="to" value={to} onChange={(e) => setTo(e.target.value)} list={`${uid}-dest`} placeholder={L.toPh} autoComplete="off" className={cn(input, "[&::-webkit-calendar-picker-indicator]:hidden")} required={tab === "flights"} />
          </div>
        )}

        {/* Date */}
        <div className={field}>
          <label htmlFor={`${uid}-date`} className={label}><CalendarDays className="size-3.5" />{L.date}</label>
          <input id={`${uid}-date`} name="date" type="date" onFocus={(e) => { e.currentTarget.min = today(); }} className={cn(input, "cursor-pointer [color-scheme:light]")} />
        </div>

        {/* Travellers */}
        <div className={field}>
          <label htmlFor={`${uid}-pax`} className={label}><Users className="size-3.5" />{L.pax}</label>
          <select id={`${uid}-pax`} name="pax" defaultValue="2" className={cn(input, "cursor-pointer appearance-none")}>
            {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {tab === "hotels" ? (n === 1 ? "guest" : "guests") : n === 1 ? "traveller" : "travellers"}</option>)}
          </select>
        </div>

        <motion.button
          type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          className={cn("inline-flex items-center justify-center gap-2 rounded-xl bg-xo-coral font-bold text-white shadow-[0_12px_24px_-12px_rgb(227_75_67/0.9)] transition-colors hover:bg-xo-coral-600",
            desktop ? "h-[68px] px-8 text-[17px]" : "col-span-2 mt-0.5 h-[52px] text-base")}
        >
          <Search className="size-5" strokeWidth={2.6} />
          {desktop ? L.cta : tab === "flights" || tab === "hotels" ? "Request a quote" : "Search Trips"}
        </motion.button>
      </form>

      <AnimatePresence>
        {quote && (
          <motion.div
            role="status" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={cn("relative mt-3 rounded-xl bg-xo-bg p-4 pr-11 text-sm text-xo-navy", desktop && "mx-1 flex items-center gap-4")}>
              <button type="button" onClick={() => setQuote(null)} aria-label="Dismiss" className="absolute right-1.5 top-1.5 grid size-9 place-items-center rounded-full text-xo-navy-soft hover:bg-white"><X className="size-4" /></button>
              <p className="flex-1">
                <strong className="font-bold">Online {quote.kind === "flights" ? "flight" : "hotel"} booking isn&apos;t live yet.</strong>{" "}
                Send these details and our team will reply with a quote. Nothing is booked or charged until you confirm.
              </p>
              <div className={cn("flex flex-wrap gap-2", !desktop && "mt-3")}>
                <a href={`${site.social.whatsapp}?text=${encodeURIComponent(quote.text)}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-pill bg-xo-teal-700 px-4 font-bold text-white hover:bg-xo-navy">
                  <MessageCircle className="size-4" /> Get a quote on WhatsApp
                </a>
                <Link href={`/holidays${quote.to ? `?destination=${encodeURIComponent(quote.to)}` : ""}`} className="inline-flex h-10 items-center rounded-pill border border-xo-line bg-white px-4 font-bold text-xo-navy hover:border-xo-navy">
                  Packages with {quote.kind === "flights" ? "flights" : "stays"} included
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <datalist id={`${uid}-cities`}>{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
      <datalist id={`${uid}-dest`}>{popularDestinations.map((d) => <option key={d} value={d} />)}</datalist>
    </div>
  );
}
