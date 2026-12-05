import { cn } from "@/lib/cn";

/* Hand-drawn travel doodles and sticker shapes used across the homepage
   artwork. Decorative only: every one is aria-hidden. */

type P = { className?: string };
const stroke = { stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

export function Squiggle({ className }: P) {
  return <svg viewBox="0 0 120 24" preserveAspectRatio="none" className={className} aria-hidden="true"><path {...stroke} strokeWidth={3} d="M3 14c9-10 15 8 24 0s15-10 24 0 15 8 24 0 15-10 24 0 12 6 18 2" /></svg>;
}

export function Sparkle({ className }: P) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path fill="currentColor" d="M12 1.5c.6 4.6 3.4 7.6 9 9-5.6 1.4-8.4 4.4-9 9-.6-4.6-3.4-7.6-9-9 5.6-1.4 8.4-4.4 9-9Z" /></svg>;
}

export function SunDoodle({ className }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="8" {...stroke} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <path key={i} {...stroke} d={`M${(24 + Math.cos(a) * 13).toFixed(2)} ${(24 + Math.sin(a) * 13).toFixed(2)}L${(24 + Math.cos(a) * 19).toFixed(2)} ${(24 + Math.sin(a) * 19).toFixed(2)}`} />;
      })}
    </svg>
  );
}

export function CompassDoodle({ className }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="18" {...stroke} strokeDasharray="3 5" />
      <path {...stroke} d="m24 10 5 14-5 14-5-14 5-14Z" />
      <circle cx="24" cy="24" r="2" fill="currentColor" />
    </svg>
  );
}

export function PalmDoodle({ className }: P) {
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true"><path {...stroke} d="M24 44c1-10 0-18-2-24M22 20c-4-6-11-7-16-4 6 0 10 2 12 6M22 20c2-7 9-10 15-8-6 1-10 4-11 9M22 20c-6-2-12 1-14 7 4-3 9-4 13-3M22 20c6-1 12 3 13 9-4-4-9-6-12-5" /></svg>;
}

export function HandArrow({ className }: P) {
  return <svg viewBox="0 0 80 48" className={className} aria-hidden="true"><path {...stroke} strokeWidth={2.5} d="M4 8c14 26 38 34 64 28M58 26l10 10-13 6" /></svg>;
}

/** Spiky discount sticker. Put the text inside as children of a wrapper. */
/* Precomputed with fixed precision so server and browser render identical markup. */
const BURST = Array.from({ length: 28 }, (_, i) => {
  const r = i % 2 ? 42 : 50, a = (i * Math.PI) / 14 - Math.PI / 2;
  return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`;
}).join(" ");

export function Starburst({ className, children }: P & { children?: React.ReactNode }) {
  return (
    <div className={cn("relative grid place-items-center", className)}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true"><polygon points={BURST} fill="currentColor" /></svg>
      <div className="relative text-center leading-none">{children}</div>
    </div>
  );
}

/** Rubber-stamp ring with text around it. */
export function StampRing({ className, text, id }: P & { text: string; id: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs><path id={id} d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" /></defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 4" />
      <text fill="currentColor" fontSize="10.5" fontWeight="800" letterSpacing="3.2"><textPath href={`#${id}`}>{text}</textPath></text>
    </svg>
  );
}
