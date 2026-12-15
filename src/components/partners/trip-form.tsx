"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { LocateFixed, MapPinCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button, Field, Input, Select } from "@/components/ui";
import { partners as rules } from "@/config/partners";
import { declareTrip, updateTrip } from "@/app/(site)/partners/actions";

type Loc = { lat: number; lng: number } | null;
export type TripInitial = { destinationId?: string; destinationText?: string; startDate?: string; endDate?: string; note?: string | null };

/* Adds a trip, or edits one when `tripId` is set. The browser's location is used
   only to measure distance to other travelers; it's rounded on the server and
   never shown. Editing keeps the saved location unless a new one is shared. */
export function TripForm({ destinations, minDate, tripId, initial, onDone, onCancel }: {
  destinations: { id: string; name: string }[];
  minDate: string;
  tripId?: string;
  initial?: TripInitial;
  onDone?: () => void;
  onCancel?: () => void;
}) {
  const router = useRouter();
  const uid = React.useId();
  const editing = Boolean(tripId);
  const [dest, setDest] = React.useState(initial?.destinationId ?? (initial?.destinationText ? "other" : ""));
  const [other, setOther] = React.useState(initial?.destinationId ? "" : initial?.destinationText ?? "");
  const [start, setStart] = React.useState(initial?.startDate ?? "");
  const [end, setEnd] = React.useState(initial?.endDate ?? "");
  const [note, setNote] = React.useState(initial?.note ?? "");
  const [loc, setLoc] = React.useState<Loc>(null);
  const [locMsg, setLocMsg] = React.useState("");
  const [msg, setMsg] = React.useState("");
  const [pending, start_] = React.useTransition();
  const id = (s: string) => `${uid}-${s}`;

  const locate = () => {
    setLocMsg("");
    if (!("geolocation" in navigator)) return setLocMsg("Your browser can't share location. Try another browser.");
    setLocMsg("Finding your location...");
    navigator.geolocation.getCurrentPosition(
      (p) => { setLoc({ lat: p.coords.latitude, lng: p.coords.longitude }); setLocMsg(""); },
      (e) => setLocMsg(e.code === e.PERMISSION_DENIED
        ? `Location is blocked. Allow it in your browser's site settings: we need it to find travelers within ${rules.radiusKm} km of you.`
        : "We couldn't get your location. Try again."),
      { enableHighAccuracy: false, timeout: 15_000, maximumAge: 600_000 },
    );
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    if (!dest) return setMsg("Pick a destination.");
    if (dest === "other" && other.trim().length < 2) return setMsg("Type where you're going.");
    if (!start || !end) return setMsg("Pick your travel dates.");
    if (end < start) return setMsg("The end date must be on or after the start date.");
    if (!editing && !loc) return setMsg("Share your location first.");
    start_(async () => {
      const fields = {
        destinationId: dest !== "other" ? dest : undefined,
        destinationText: dest === "other" ? other.trim() : undefined,
        startDate: start, endDate: end, note: note.trim() || undefined,
        ...(loc && { lat: loc.lat, lng: loc.lng }),
      };
      const r = editing ? await updateTrip({ id: tripId, ...fields }) : await declareTrip(fields);
      if (!r.ok) return setMsg(r.message);
      if (!editing) { setDest(""); setOther(""); setStart(""); setEnd(""); setNote(""); setLoc(null); }
      onDone?.();
      router.refresh();
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field label="Destination" htmlFor={id("dest")}>
        <Select id={id("dest")} value={dest} onChange={(e) => setDest(e.target.value)} required>
          <option value="">Pick a destination</option>
          {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          <option value="other">Somewhere else…</option>
        </Select>
      </Field>
      {dest === "other" && (
        <Field label="Where to" htmlFor={id("other")}><Input id={id("other")} value={other} maxLength={60} onChange={(e) => setOther(e.target.value)} placeholder="e.g. Hampi" /></Field>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Start date" htmlFor={id("start")}><Input id={id("start")} type="date" min={minDate || undefined} value={start} onChange={(e) => setStart(e.target.value)} required /></Field>
        <Field label="End date" htmlFor={id("end")}><Input id={id("end")} type="date" min={start || minDate || undefined} value={end} onChange={(e) => setEnd(e.target.value)} required /></Field>
      </div>
      <Field label="A short note" htmlFor={id("note")} hint={`Optional · ${note.length}/${rules.noteMax}`}>
        <textarea id={id("note")} rows={3} maxLength={rules.noteMax} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What you'd like to do, and the kind of company you're after"
          className="w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-mute focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100" />
      </Field>
      <p className="text-xs text-ink-mute">
        Your travel preferences (interests and languages) come from <a href="/account/profile" className="font-semibold text-sky-700 underline-offset-2 hover:underline">your profile</a>.
      </p>
      <div className={cn("rounded-md border p-3 text-sm", loc ? "border-leaf-600/30 bg-leaf-50 text-leaf-700" : "border-line bg-cream/60 text-ink-soft")}>
        {loc ? (
          <p className="flex items-center gap-2 font-semibold"><MapPinCheck className="size-4 shrink-0" aria-hidden="true" /> Location shared. Only your city is shown to others.</p>
        ) : (
          <>
            <p>{editing
              ? "We'll keep the location you shared when you added this trip. Moved? Share it again."
              : `We match you with travellers within ${rules.radiusKm} km of where you are now. Your exact location is never shown.`}</p>
            <Button type="button" size="sm" variant="outline" className="mt-2" onClick={locate}><LocateFixed className="size-4" aria-hidden="true" /> Share my location</Button>
          </>
        )}
        {locMsg && <p role="status" className="mt-2 font-semibold text-ink">{locMsg}</p>}
      </div>
      {msg && <p role="alert" className="text-sm font-semibold text-coral-700">{msg}</p>}
      <div className="flex gap-2">
        {onCancel && <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>Cancel</Button>}
        <Button type="submit" className="flex-1" disabled={pending}>{pending ? "Saving..." : editing ? "Save changes" : "Save trip"}</Button>
      </div>
    </form>
  );
}
