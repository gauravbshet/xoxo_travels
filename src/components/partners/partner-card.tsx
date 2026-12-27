"use client";

import * as React from "react";
import { BadgeCheck, CalendarDays, Languages, MapPin, Navigation, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { RequestButton, SafetyMenu } from "./partner-buttons";
import { Modal } from "./ui";
import type { MatchCard } from "@/lib/partners";

const dShort = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });
const dLong = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const range = (a: string, b: string) => `${dShort.format(new Date(a))} – ${dLong.format(new Date(b))}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** One traveller going your way: photo first, then the trip you share, then who they are. */
export function PartnerCard({ m, onSent }: { m: MatchCard; onSent?: () => void }) {
  const [open, setOpen] = React.useState(false);
  const common = m.sharedInterests.length + m.sharedLanguages.length;
  const intro = m.note || m.bio;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-paper shadow-card transition-shadow duration-base hover:shadow-card-hover">
      <button type="button" onClick={() => setOpen(true)} className="relative block aspect-[4/3] w-full overflow-hidden bg-sky-50 text-left" aria-label={`View ${m.name}'s profile`}>
        <Photo url={m.photoUrl} name={m.name} className="transition-transform duration-base ease-out-soft group-hover:scale-[1.03]" />
        <span className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden="true" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-pill bg-paper/95 px-2.5 py-1 text-xs font-bold text-ink shadow-sm">
          <Navigation className="size-3.5 text-sky-600" aria-hidden="true" /> {cap(m.distance)}
        </span>
        {common > 0 && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-pill bg-xo-coral px-2.5 py-1 text-xs font-bold text-white shadow-sm">
            <Sparkles className="size-3.5" aria-hidden="true" /> {common} in common
          </span>
        )}
        <span className="absolute inset-x-4 bottom-3 text-white">
          <span className="flex items-center gap-1.5 font-display text-2xl font-bold leading-tight drop-shadow-sm">
            <span className="truncate">{m.name}</span>
            {m.age ? <span className="font-sans text-xl font-medium text-white/90">{m.age}</span> : null}
            {m.verified && <BadgeCheck className="size-5 shrink-0 fill-sky-500 text-white" aria-label="Verified traveller" />}
          </span>
          <span className="mt-0.5 flex items-center gap-1 text-sm text-white/90"><MapPin className="size-3.5 shrink-0" aria-hidden="true" /><span className="truncate">{m.city}</span></span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex items-start gap-2 rounded-md bg-sky-50/70 px-3 py-2 text-sm text-sky-700">
          <CalendarDays className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span><span className="font-bold">{m.destination}</span> · {range(m.overlap.start, m.overlap.end)}{m.togetherDays !== null && <span className="block text-xs text-sky-700/80">{m.togetherDays} {m.togetherDays === 1 ? "day" : "days"} together</span>}</span>
        </p>

        {intro ? <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-ink">&ldquo;{intro}&rdquo;</p> : <p className="mt-3 text-sm italic text-ink-mute">No intro yet.</p>}

        <Tags icon={Sparkles} label="Interests" items={m.interests} shared={m.sharedInterests} />
        <Tags icon={Languages} label="Languages" items={m.languages} shared={m.sharedLanguages} />

        <div className="mt-auto flex items-center gap-2 pt-5">
          <RequestButton toId={m.userId} name={m.name} state={m.state} conversationId={m.conversationId} className="flex-1" onSent={onSent} />
          <SafetyMenu userId={m.userId} name={m.name} onDone={onSent} />
        </div>
        <button type="button" onClick={() => setOpen(true)} className="mt-2 self-center text-sm font-semibold text-sky-700 underline-offset-4 hover:underline">View profile</button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={m.name}>
        <ProfileBody m={m} onSent={onSent} />
      </Modal>
    </article>
  );
}

function Tags({ icon: Icon, label, items, shared }: { icon: typeof Sparkles; label: string; items: string[]; shared: string[] }) {
  if (!items.length) return null;
  const shown = [...items].sort((a, b) => Number(shared.includes(b)) - Number(shared.includes(a))).slice(0, 4);
  const more = items.length - shown.length;
  return (
    <div className="mt-3 flex items-start gap-2">
      <Icon className="mt-1 size-4 shrink-0 text-ink-mute" aria-label={label} />
      <ul className="flex min-w-0 flex-wrap gap-1.5" aria-label={label}>
        {shown.map((x) => {
          const s = shared.includes(x);
          return <li key={x} className={cn("rounded-pill px-2.5 py-0.5 text-xs font-semibold", s ? "bg-xo-coral-50 text-xo-coral-600 ring-1 ring-xo-coral/25" : "bg-cream-deep text-ink-soft")}>{s && <span className="sr-only">In common: </span>}{x}</li>;
        })}
        {more > 0 && <li className="px-1 py-0.5 text-xs font-semibold text-ink-mute">+{more}</li>}
      </ul>
    </div>
  );
}

function ProfileBody({ m, onSent }: { m: MatchCard; onSent?: () => void }) {
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-sky-50"><Photo url={m.photoUrl} name={m.name} /></div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <p className="font-display text-2xl font-bold">{m.name}{m.age ? <span className="font-sans font-medium text-ink-soft">, {m.age}</span> : null}</p>
        {m.verified && <span className="inline-flex items-center gap-1 rounded-pill bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700"><BadgeCheck className="size-3.5" aria-hidden="true" /> Verified traveller</span>}
      </div>
      <dl className="mt-3 grid gap-2 text-sm">
        <Row icon={MapPin} label="From">{m.city} · {m.distance}</Row>
        <Row icon={CalendarDays} label="Trip">{m.destination} · {m.togetherDays === null ? "" : "together "}{range(m.overlap.start, m.overlap.end)}{m.togetherDays !== null && ` (${m.togetherDays} ${m.togetherDays === 1 ? "day" : "days"})`}</Row>
      </dl>
      {m.note && <Block title="About this trip"><p>&ldquo;{m.note}&rdquo;</p></Block>}
      {m.bio && <Block title="About me"><p className="whitespace-pre-line">{m.bio}</p></Block>}
      {m.interests.length > 0 && <Block title="Interests"><Chips items={m.interests} shared={m.sharedInterests} /></Block>}
      {m.languages.length > 0 && <Block title="Languages"><Chips items={m.languages} shared={m.sharedLanguages} /></Block>}
      <div className="mt-6 flex items-center gap-2">
        <RequestButton toId={m.userId} name={m.name} state={m.state} conversationId={m.conversationId} className="flex-1" onSent={onSent} />
        <SafetyMenu userId={m.userId} name={m.name} onDone={onSent} />
      </div>
    </div>
  );
}

const Row = ({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) => (
  <div className="flex items-start gap-2"><dt className="sr-only">{label}</dt><Icon className="mt-0.5 size-4 shrink-0 text-ink-mute" aria-hidden="true" /><dd className="text-ink-soft">{children}</dd></div>
);
const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-5"><h3 className="mb-1.5 text-xs font-bold uppercase tracking-[0.1em] text-ink-mute">{title}</h3><div className="text-[15px] text-ink">{children}</div></section>
);
const Chips = ({ items, shared }: { items: string[]; shared: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">{items.map((x) => <li key={x} className={cn("rounded-pill px-2.5 py-1 text-xs font-semibold", shared.includes(x) ? "bg-xo-coral-50 text-xo-coral-600 ring-1 ring-xo-coral/25" : "bg-cream-deep text-ink-soft")}>{x}{shared.includes(x) && <span className="sr-only"> (in common)</span>}</li>)}</ul>
);

function Photo({ url, name, className }: { url: string | null; name: string; className?: string }) {
  return url
    // eslint-disable-next-line @next/next/no-img-element -- user uploads come from storage, not a configured image host
    ? <img src={url} alt="" loading="lazy" className={cn("absolute inset-0 size-full object-cover", className)} />
    : <span className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sky-100 to-sky-50 font-display text-6xl font-bold text-sky-700" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</span>;
}
