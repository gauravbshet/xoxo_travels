"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, Clock, Flag, MessageCircle, MoreHorizontal, Send, ShieldOff, UserPlus, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button, Select } from "@/components/ui";
import { partners as rules } from "@/config/partners";
import { blockUser, reportUser, respondRequest, sendRequest, setDiscoverable, withdrawRequest } from "@/app/(site)/partners/actions";
import { ConfirmButton, Modal } from "./ui";

const input = "w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-mute focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100";

function useAction() {
  const router = useRouter();
  const [pending, start] = React.useTransition();
  const [msg, setMsg] = React.useState("");
  const run = (fn: () => Promise<{ ok: boolean; message?: string }>, after?: () => void) => start(async () => {
    setMsg("");
    try {
      const r = await fn();
      if (r.ok) { after?.(); router.refresh(); } else setMsg(r.message ?? "Something went wrong. Try again.");
    } catch {
      setMsg("We couldn't reach the server. Check your connection and try again.");
    }
  });
  return { pending, msg, run, router };
}

const Err = ({ msg, className }: { msg: string; className?: string }) => (msg ? <p role="alert" className={cn("mt-1.5 text-sm font-semibold text-coral-700", className)}>{msg}</p> : null);

export function DiscoverableToggle({ on, canEnable }: { on: boolean; canEnable: boolean }) {
  const { pending, msg, run } = useAction();
  return (
    <div>
      <label className={cn("flex items-start gap-3", canEnable || on ? "cursor-pointer" : "cursor-not-allowed opacity-60")}>
        <span className="relative mt-0.5 inline-flex shrink-0">
          <input type="checkbox" role="switch" className="peer sr-only" checked={on} disabled={pending || (!canEnable && !on)} onChange={(e) => run(() => setDiscoverable(e.target.checked))} />
          <span className="h-6 w-11 rounded-pill bg-line transition-colors peer-checked:bg-sky-600 peer-focus-visible:ring-4 peer-focus-visible:ring-sky-100" />
          <span className="absolute left-0.5 top-0.5 size-5 rounded-pill bg-white shadow transition-transform peer-checked:translate-x-5" />
        </span>
        <span>
          <span className="block font-semibold text-ink">Show me in Find a Partner</span>
          <span className="text-sm text-ink-soft">Travellers near you see your name, photo, age and city. Turn off any time.</span>
        </span>
      </label>
      <Err msg={msg} />
    </div>
  );
}

type State = "none" | "sent" | "received" | "connected" | "unavailable";

/** The main action on a traveller: request, waiting, reply, or message once connected. */
export function RequestButton({ toId, name, state, conversationId, className, onSent }: { toId: string; name: string; state: State; conversationId: string | null; className?: string; onSent?: () => void }) {
  const { pending, msg, run } = useAction();
  const [open, setOpen] = React.useState(false);
  const [text, setText] = React.useState("");
  const full = cn("w-full", className);

  if (state === "connected") return <Button href={conversationId ? `/chat/${conversationId}` : "/chat"} className={full}><MessageCircle className="size-4" aria-hidden="true" /> Message</Button>;
  if (state === "sent") return <span className={cn("inline-flex h-11 items-center justify-center gap-2 rounded-pill bg-cream-deep px-5 text-sm font-semibold text-ink-soft", full)}><Clock className="size-4" aria-hidden="true" /> Request sent</span>;
  if (state === "received") return <Button href="/partners/requests" variant="outline" className={full}>Reply to request</Button>;
  if (state === "unavailable") return <span className={cn("inline-flex h-11 items-center justify-center rounded-pill bg-cream-deep px-5 text-sm text-ink-mute", full)}>Not available</span>;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn("inline-flex h-11 items-center justify-center gap-2 rounded-pill bg-xo-coral px-5 text-[15px] font-bold text-white transition-colors hover:bg-xo-coral-600 active:scale-[0.98]", full)}>
        <UserPlus className="size-4" aria-hidden="true" /> Send travel request
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={`Send ${name} a request`}>
        <p className="text-sm text-ink-soft">If {name} accepts, a private chat opens for you both. If not, nothing is announced.</p>
        <label htmlFor={`rq-${toId}`} className="mt-4 block text-sm font-semibold text-ink">Say hi <span className="font-normal text-ink-mute">(optional)</span></label>
        <textarea id={`rq-${toId}`} rows={4} maxLength={rules.requestMessageMax} value={text} onChange={(e) => setText(e.target.value)} placeholder={`What you're planning, and why you'd travel well together`} className={cn(input, "mt-1.5")} />
        <p className="mt-1 text-right text-xs text-ink-mute">{text.length}/{rules.requestMessageMax}</p>
        <Err msg={msg} />
        <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button disabled={pending} onClick={() => run(() => sendRequest({ toId, message: text.trim() || undefined }), () => { setOpen(false); setText(""); onSent?.(); })}>
            <Send className="size-4" aria-hidden="true" /> {pending ? "Sending..." : "Send request"}
          </Button>
        </div>
      </Modal>
    </>
  );
}

export function RespondButtons({ id, name }: { id: string; name: string }) {
  const { pending, msg, run, router } = useAction();
  return (
    <div>
      <div className="flex gap-2">
        <Button className="flex-1 sm:flex-none" disabled={pending} onClick={() => run(async () => {
          const r = await respondRequest({ id, accept: true });
          if (r.ok && r.conversationId) router.push(`/chat/${r.conversationId}`);
          return r;
        })}><Check className="size-4" aria-hidden="true" /> Accept</Button>
        <ConfirmButton
          title={`Decline ${name}'s request?`}
          body={`${name} won't be told. They just won't be able to send you another request.`}
          confirmLabel="Decline"
          pending={pending}
          onConfirm={() => run(() => respondRequest({ id, accept: false }))}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-pill border border-line bg-paper px-5 text-[15px] font-semibold text-ink transition-colors hover:border-coral-600 hover:text-coral-700 sm:flex-none"
        >
          <X className="size-4" aria-hidden="true" /> Decline
        </ConfirmButton>
      </div>
      <Err msg={msg} />
    </div>
  );
}

export function WithdrawButton({ id, name }: { id: string; name: string }) {
  const { pending, msg, run } = useAction();
  return (
    <div>
      <ConfirmButton
        title="Withdraw this request?"
        body={`${name} won't see it any more. You can send a new one later.`}
        confirmLabel="Withdraw"
        pending={pending}
        onConfirm={() => run(() => withdrawRequest(id))}
        className="inline-flex h-10 items-center justify-center rounded-pill border border-line bg-paper px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-coral-600 hover:text-coral-700"
      >
        Withdraw
      </ConfirmButton>
      <Err msg={msg} />
    </div>
  );
}

/* Report and block, behind one small button on every person. */
export function SafetyMenu({ userId, name, onBlocked, onDone, variant = "icon" }: { userId: string; name: string; onBlocked?: string; onDone?: () => void; variant?: "icon" | "text" }) {
  const { pending, msg, run, router } = useAction();
  const [mode, setMode] = React.useState<"closed" | "menu" | "report" | "block" | "done">("closed");
  const [reason, setReason] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [alsoBlock, setAlsoBlock] = React.useState(true);
  const close = () => setMode("closed");

  return (
    <>
      {variant === "icon" ? (
        <button type="button" onClick={() => setMode("menu")} aria-label={`Report or block ${name}`} className="grid size-11 shrink-0 place-items-center rounded-pill border border-line bg-paper text-ink-soft transition-colors hover:border-ink/30 hover:text-ink">
          <MoreHorizontal className="size-5" />
        </button>
      ) : (
        <button type="button" onClick={() => setMode("menu")} className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-mute hover:text-ink">
          <Flag className="size-3.5" aria-hidden="true" /> Report or block
        </button>
      )}
      <Modal open={mode !== "closed"} onClose={close} title={mode === "report" ? `Report ${name}` : mode === "block" ? `Block ${name}?` : mode === "done" ? "Thanks for telling us" : name}>
        {mode === "menu" && (
          <div className="grid gap-2">
            <button type="button" onClick={() => setMode("report")} className="flex items-center gap-3 rounded-md border border-line p-4 text-left hover:bg-cream/60">
              <Flag className="size-5 shrink-0 text-ink-soft" aria-hidden="true" />
              <span><span className="block font-semibold text-ink">Report</span><span className="text-sm text-ink-soft">Tell our team about something that isn&apos;t right.</span></span>
            </button>
            <button type="button" onClick={() => setMode("block")} className="flex items-center gap-3 rounded-md border border-line p-4 text-left hover:bg-coral-50">
              <ShieldOff className="size-5 shrink-0 text-coral-700" aria-hidden="true" />
              <span><span className="block font-semibold text-coral-700">Block</span><span className="text-sm text-ink-soft">You won&apos;t see each other, and any chat closes.</span></span>
            </button>
          </div>
        )}
        {mode === "block" && (
          <>
            <p className="text-ink-soft">You won&apos;t see each other in Find a Partner, pending requests are withdrawn, and any chat between you closes.</p>
            <Err msg={msg} />
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={close}>Cancel</Button>
              <Button variant="coral" disabled={pending} onClick={() => run(() => blockUser(userId), () => { close(); onDone?.(); if (onBlocked) router.push(onBlocked); })}>{pending ? "Blocking..." : "Block"}</Button>
            </div>
          </>
        )}
        {mode === "report" && (
          <div className="space-y-3">
            <label htmlFor={`rr-${userId}`} className="block text-sm font-semibold text-ink">Reason</label>
            <Select id={`rr-${userId}`} value={reason} onChange={(e) => setReason(e.target.value)}>
              <option value="">Choose a reason</option>
              {rules.reportReasons.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
            </Select>
            <textarea rows={3} maxLength={1000} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="What happened? (optional)" aria-label="Details" className={input} />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={alsoBlock} onChange={(e) => setAlsoBlock(e.target.checked)} className="size-4 accent-sky-600" /> Also block {name}</label>
            <Err msg={msg} />
            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={close}>Cancel</Button>
              <Button disabled={pending} onClick={() => run(async () => {
                const r = await reportUser({ targetId: userId, reason, details: details || undefined, alsoBlock });
                if (r.ok) { setMode("done"); if (alsoBlock) onDone?.(); if (alsoBlock && onBlocked) router.push(onBlocked); }
                return r;
              })}>{pending ? "Sending..." : "Send report"}</Button>
            </div>
          </div>
        )}
        {mode === "done" && (
          <>
            <p className="text-ink-soft">Our team will review this. {alsoBlock ? `${name} is blocked.` : ""}</p>
            <div className="mt-6 flex justify-end"><Button onClick={close}>Done</Button></div>
          </>
        )}
      </Modal>
    </>
  );
}
