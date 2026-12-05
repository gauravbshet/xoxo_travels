import { cn } from "@/lib/cn";

/* Hero entrance: content rises in on first paint. Pure CSS (the `hero-rise`
   utility), so it runs before hydration, never leaves text hidden if
   JavaScript fails, and is skipped under reduced motion. */
export function Rise({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("hero-rise", className)} style={{ "--delay": `${Math.round(delay * 1000)}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
