"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, Pencil, Plane, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui";
import { endTrip } from "@/app/(site)/partners/actions";
import { TripForm, type TripInitial } from "./trip-form";
import { Collapsible, ConfirmButton, Modal } from "./ui";
import type { MyTrip } from "@/lib/partners";

const dShort = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });
const dLong = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const range = (a: string, b: string) => `${dShort.format(new Date(a))} – ${dLong.format(new Date(b))}`;

function status(t: MyTrip, today: string) {
  if (t.startDate <= today) return { label: "Travelling now", tone: "bg-leaf-50 text-leaf-700" };
  const days = Math.round((Date.parse(t.startDate) - Date.parse(today)) / 86_400_000);
  return { label: days === 1 ? "Starts tomorrow" : `In ${days} days`, tone: "bg-cream-deep text-ink-soft" };
}

/** The sidebar: your trips, which one is being matched, and adding or editing one. */
export function MyTrips({ trips, selectedId, destinations, minDate, today, maxTrips, prefill }: {
  trips: MyTrip[];
  selectedId?: string;
  destinations: { id: string; name: string }[];
  minDate: string;
  today: string;
  maxTrips: number;
  /** From the hero search when no saved trip matches it: opens "Add a trip" filled in. */
  prefill?: TripInitial;
}) {
  const [adding, setAdding] = React.useState(Boolean(prefill));
  const [editing, setEditing] = React.useState<MyTrip | null>(null);
  const canAdd = trips.length < maxTrips;
  const selected = trips.find((t) => t.id === selectedId);

  const summary = (
    <span className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-pill bg-sky-50 text-sky-700"><Plane className="size-4" aria-hidden="true" /></span>
      <span className="min-w-0">
        <span className="block font-display font-bold text-ink">My trips <span className="font-sans text-sm font-semibold text-ink-mute">({trips.length})</span></span>
        <span className="block truncate text-sm text-ink-soft">{selected ? `Matching for ${selected.destination}` : "Add a trip to start matching"}</span>
      </span>
    </span>
  );

  return (
    <Collapsible summary={summary} defaultOpen={trips.length === 0 || Boolean(prefill)}>
      <section aria-labelledby="my-trips-h" className="rounded-lg bg-paper p-4 shadow-card sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 id="my-trips-h" className="text-lg">My trips</h2>
          <span className="text-xs font-semibold text-ink-mute">{trips.length}/{maxTrips} active</span>
        </div>

        {trips.length === 0 ? (
          <div className="mt-4 rounded-md bg-cream/70 p-4 text-center">
            <Plane className="mx-auto size-6 text-sky-600" aria-hidden="true" />
            <p className="mt-2 font-semibold text-ink">No trips yet</p>
            <p className="mt-1 text-sm text-ink-soft">Add where you&apos;re going and when. We&apos;ll show travellers on the same trip near you.</p>
          </div>
        ) : (
          <ul className="mt-4 space-y-2.5">
            {trips.map((t) => {
              const on = t.id === selectedId;
              const s = status(t, today);
              return (
                <li key={t.id} className={cn("group relative rounded-md border p-3.5 transition-colors", on ? "border-sky-600/40 bg-sky-50/70" : "border-line/80 hover:border-sky-500/40 hover:bg-cream/50")}>
                  <Link href={`/partners?trip=${t.id}`} aria-current={on ? "true" : undefined} className="block pr-20 after:absolute after:inset-0 after:content-['']">
                    <span className="block truncate font-display text-[17px] font-bold text-ink">{t.destination}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft"><CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />{range(t.startDate, t.endDate)}</span>
                  </Link>
                  <span className={cn("mt-2 inline-block rounded-pill px-2 py-0.5 text-[11px] font-bold", s.tone)}>{s.label}</span>
                  {on && <span className="ml-1.5 inline-block rounded-pill bg-sky-600 px-2 py-0.5 text-[11px] font-bold text-white">Selected</span>}
                  <div className="absolute right-2 top-2 z-10 flex gap-0.5">
                    <button type="button" onClick={() => { setEditing(t); setAdding(false); }} aria-label={`Edit trip to ${t.destination}`} className="grid size-9 place-items-center rounded-pill text-ink-soft hover:bg-paper hover:text-ink">
                      <Pencil className="size-4" />
                    </button>
                    <EndTrip trip={t} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {canAdd ? (
          adding ? (
            <div className="mt-5 border-t border-line/70 pt-5">
              <h3 className="mb-4 text-base">Add a trip</h3>
              <TripForm destinations={destinations} minDate={minDate} initial={prefill} onDone={() => setAdding(false)} onCancel={() => setAdding(false)} />
            </div>
          ) : (
            <Button className="mt-4 w-full" onClick={() => setAdding(true)}><Plus className="size-4" aria-hidden="true" /> Add a trip</Button>
          )
        ) : (
          <p className="mt-4 text-center text-xs text-ink-mute">You can have {maxTrips} trips at a time. End one to add another.</p>
        )}
      </section>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing ? `Edit trip to ${editing.destination}` : "Edit trip"}>
        {editing && (
          <TripForm
            key={editing.id}
            tripId={editing.id}
            destinations={destinations}
            minDate={minDate}
            initial={{ destinationId: editing.destinationId ?? undefined, destinationText: editing.destination, startDate: editing.startDate, endDate: editing.endDate, note: editing.note }}
            onDone={() => setEditing(null)}
            onCancel={() => setEditing(null)}
          />
        )}
      </Modal>
    </Collapsible>
  );
}

function EndTrip({ trip }: { trip: MyTrip }) {
  const router = useRouter();
  const [pending, start] = React.useTransition();
  return (
    <ConfirmButton
      title="End this trip?"
      body={`Your trip to ${trip.destination} stops showing in matches. Chats you already have stay open.`}
      confirmLabel="End trip"
      pending={pending}
      onConfirm={() => start(async () => {
        await endTrip(trip.id);
        // Leave the ended trip's page so matches move to the next trip.
        router.replace("/partners");
        router.refresh();
      })}
      className="grid size-9 place-items-center rounded-pill text-ink-soft hover:bg-paper hover:text-coral-700"
    >
      <Trash2 className="size-4" aria-label={`End trip to ${trip.destination}`} />
    </ConfirmButton>
  );
}
