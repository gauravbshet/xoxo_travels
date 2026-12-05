import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";

/* The brand logo (public/logo.png, the XOXO Travel artwork supplied with the
   project). The PNG has empty space under the artwork, so the frame crops
   to the drawn area and every placement lines up with its neighbours. */
export function Wordmark({ className, light = false, size = "md" }: { className?: string; light?: boolean; size?: "md" | "lg" }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={cn("inline-flex shrink-0 items-center rounded-md", className)}>
      <span
        className={cn("block overflow-hidden", size === "lg" ? "h-12 xl:h-[52px]" : "h-10 sm:h-11")}
        style={{ aspectRatio: "1536 / 830" }}
      >
        <Image
          src="/logo.png"
          alt={`${site.name} logo`}
          width={1536}
          height={1024}
          loading="eager"
          sizes="104px"
          className={cn("block h-auto w-full", light ? "drop-shadow-[0_2px_6px_rgb(0_0_0/0.35)]" : "drop-shadow-[0_2px_4px_rgb(38_55_70/0.18)]")}
        />
      </span>
    </Link>
  );
}
