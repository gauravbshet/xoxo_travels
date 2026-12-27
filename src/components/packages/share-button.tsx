"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Link2, MessageCircle, Send, Share2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";
import { Modal } from "@/components/partners/ui";

type Props = {
  slug: string;
  /** The page to share. Defaults to the holiday package page. */
  path?: string;
  /** "package" or "trip", for the wording. */
  noun?: string;
  title: string;
  destinationName: string;
  /** Per person, INR */
  price: number;
  /** First highlights, used as the short description. May be empty. */
  highlights?: string[];
  /** "icon": round icon-only button for cards. "labelled": icon + "Share" for the detail page. */
  variant?: "icon" | "labelled";
  className?: string;
};

const TOAST_MS = 2500;

/** Share one package: the device's share sheet where there is one, otherwise a small dialog
 *  (WhatsApp, Telegram, Facebook, X, copy link). The link is built from the slug and the
 *  site's own origin, so each package shares its own page on whichever domain it is served from. */
export function ShareButton({ slug, path = `/holidays/${slug}`, noun = "package", title, destinationName, price, highlights = [], variant = "icon", className }: Props) {
  const [open, setOpen] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);
  const timer = React.useRef<number>(0);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const say = (msg: string) => {
    setToast(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), TOAST_MS);
  };

  const url = () => `${window.location.origin}${path}`;
  const blurb = () => {
    const about = highlights.slice(0, 2).join(", ");
    return `${title} in ${destinationName}${about ? ` (${about})` : ""}. From ${formatINR(price)} per person.`;
  };

  const onShare = async (e: React.MouseEvent) => {
    // The card's stretched link sits underneath; keep this click from following it.
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: blurb(), url: url() });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return; // user closed the sheet
        // Any other failure: fall through to the dialog so sharing still works.
      }
    }
    setOpen(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      say(`${noun[0].toUpperCase()}${noun.slice(1)} link copied successfully!`);
      setOpen(false);
    } catch {
      say("Couldn't copy automatically. Select the link and copy it.");
    }
  };

  const message = () => `Hey! Check out this amazing ${noun === "trip" ? "group trip" : "travel package"}: ${title}\nExplore ${noun} details and pricing here: ${url()}`;
  const q = encodeURIComponent;
  const targets = open
    ? [
        { name: "WhatsApp", icon: <MessageCircle className="size-5" />, href: `https://wa.me/?text=${q(message())}` },
        { name: "Telegram", icon: <Send className="size-5" />, href: `https://t.me/share/url?url=${q(url())}&text=${q(`${title} · From ${formatINR(price)} per person`)}` },
        { name: "Facebook", icon: <span className="text-lg font-bold leading-none" aria-hidden="true">f</span>, href: `https://www.facebook.com/sharer/sharer.php?u=${q(url())}` },
        { name: "X", icon: <span className="text-lg font-bold leading-none" aria-hidden="true">𝕏</span>, href: `https://twitter.com/intent/tweet?text=${q(`${title} · From ${formatINR(price)} per person`)}&url=${q(url())}` },
      ]
    : [];

  return (
    <>
      <button
        type="button"
        onClick={onShare}
        aria-label={`Share ${title}`}
        title={`Share this ${noun}`}
        className={cn(
          "inline-flex h-9 items-center justify-center gap-1.5 rounded-pill border border-line bg-paper text-xs font-bold text-ink-soft transition-colors duration-fast hover:border-sky-500 hover:text-sky-600",
          variant === "icon" ? "size-9" : "px-3",
          className,
        )}
      >
        <Share2 className="size-4" aria-hidden="true" />
        {variant === "labelled" && "Share"}
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={`Share this ${noun}`}>
        <p className="text-sm text-ink-soft">{title}</p>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {targets.map((t) => (
            <li key={t.name}>
              <a
                href={t.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}
                className="flex h-20 flex-col items-center justify-center gap-1.5 rounded-lg border border-line bg-paper text-sm font-semibold text-ink hover:border-sky-500 hover:text-sky-600"
              >
                {t.icon}{t.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-2">
          <input
            readOnly value={open ? url() : ""} onFocus={(e) => e.currentTarget.select()} aria-label={`${noun[0].toUpperCase()}${noun.slice(1)} link`}
            className="h-10 min-w-0 flex-1 rounded-md border border-line bg-cream px-3 text-sm text-ink-soft"
          />
          <button type="button" onClick={copy} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md bg-sky-600 px-3 text-sm font-bold text-white hover:bg-sky-700">
            <Link2 className="size-4" aria-hidden="true" />Copy link
          </button>
        </div>
      </Modal>

      {/* Portalled to <body>: the card's hover transform would otherwise anchor a fixed toast to the card. */}
      {toast && createPortal(
        <p role="status" className="fixed inset-x-4 bottom-24 z-[100] mx-auto w-fit max-w-full rounded-pill bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white shadow-panel lg:bottom-8">
          {toast}
        </p>,
        document.body,
      )}
    </>
  );
}
