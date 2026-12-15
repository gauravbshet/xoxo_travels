"use client";

import * as React from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui";

/* Small client pieces shared by Find a Partner: a modal, a confirm step for
   destructive actions, and a panel that folds away on phones. */

/** A native <dialog> modal: focus trap, Escape and the backdrop come from the browser. */
export function Modal({ open, onClose, title, children, className }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-label={title}
      className={cn(
        "m-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-lg bg-paper p-0 text-ink shadow-panel backdrop:bg-ink/45 backdrop:backdrop-blur-[2px]",
        "open:animate-page-in",
        className,
      )}
    >
      {open && (
        <div className="max-h-[85dvh] overflow-y-auto">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line/70 bg-paper/95 px-5 py-3.5 backdrop-blur">
            <h2 className="font-display text-lg font-bold">{title}</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="grid size-10 place-items-center rounded-pill text-ink-soft hover:bg-cream-deep hover:text-ink">
              <X className="size-5" />
            </button>
          </div>
          <div className="p-5">{children}</div>
        </div>
      )}
    </dialog>
  );
}

/** A button that asks before it runs something that can't be undone. */
export function ConfirmButton({ children, title, body, confirmLabel, onConfirm, pending, className, tone = "danger" }: {
  children: React.ReactNode; title: string; body: string; confirmLabel: string; onConfirm: () => void; pending?: boolean; className?: string; tone?: "danger" | "neutral";
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} disabled={pending} className={className}>{children}</button>
      <Modal open={open} onClose={() => setOpen(false)} title={title}>
        <p className="text-ink-soft">{body}</p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant={tone === "danger" ? "coral" : "primary"}
            disabled={pending}
            onClick={() => { setOpen(false); onConfirm(); }}
          >
            {confirmLabel}
          </Button>
        </div>
      </Modal>
    </>
  );
}

/** Folds behind a summary button on phones and tablets; always open from 1024px. */
export function Collapsible({ summary, children, defaultOpen = false, className }: { summary: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean; className?: string }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-lg bg-paper px-4 py-3 text-left shadow-card lg:hidden"
      >
        <span className="min-w-0">{summary}</span>
        <ChevronDown className={cn("size-5 shrink-0 text-ink-soft transition-transform", open && "rotate-180")} />
      </button>
      <div id={id} className={cn(open ? "mt-3 block lg:mt-0" : "hidden", "lg:block")}>{children}</div>
    </div>
  );
}
