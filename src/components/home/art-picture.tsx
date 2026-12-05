import { getImageProps } from "next/image";
import { cn } from "@/lib/cn";
import type { Shot } from "@/config/home-media";

/**
 * One <picture> that serves a different photo (or crop) on desktop and mobile.
 * The browser downloads only the source that matches the viewport, so a page
 * can render both layouts without paying for both images.
 */
export function ArtPicture({
  desktop, mobile, className, eager = false,
}: { desktop: Shot; mobile: Shot; className?: string; eager?: boolean }) {
  const common = { alt: desktop.alt, sizes: "100vw" };
  const { props: { srcSet: desktopSet } } = getImageProps({ ...common, src: desktop.src, width: 1920, height: 1080 });
  const { props: { srcSet: mobileSet, ...rest } } = getImageProps({ ...common, alt: mobile.alt, src: mobile.src, width: 900, height: 1200 });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktopSet} />
      <source srcSet={mobileSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps via rest */}
      <img
        {...rest}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className={cn("absolute inset-0 size-full object-cover object-[var(--pos-m)] lg:object-[var(--pos-d)]", className)}
        style={{ "--pos-m": mobile.position ?? "50% 50%", "--pos-d": desktop.position ?? "50% 50%" } as React.CSSProperties}
      />
    </picture>
  );
}
