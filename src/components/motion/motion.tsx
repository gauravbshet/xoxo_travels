"use client";

import * as React from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/* Small motion building blocks for server components to wrap content in.
   All of them honour prefers-reduced-motion through MotionConfig. */

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>{children}</MotionConfig>;
}

/** Fades and lifts its children in the first time they scroll into view. */
export function InView({
  children, className, delay = 0, y = 18, as = "div",
}: { children: React.ReactNode; className?: string; delay?: number; y?: number; as?: "div" | "li" | "section" }) {
  const Tag = as === "li" ? motion.li : as === "section" ? motion.section : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </Tag>
  );
}

/** Moves its child slower than the page while the hero scrolls away (subtle parallax). */
export function Parallax({ children, className, distance = 80 }: { children: React.ReactNode; className?: string; distance?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : distance]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.1]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="absolute inset-0" style={{ y, scale }}>{children}</motion.div>
    </div>
  );
}

/** Hover lift + tap squash for any interactive element. */
export function Pressable({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 420, damping: 28 }}>
      {children}
    </motion.div>
  );
}

/** A dotted flight path that draws itself, with a small plane riding along it. */
export function FlightPath({ className, d, light = true }: { className?: string; d: string; light?: boolean }) {
  const colour = light ? "rgb(255 255 255 / 0.85)" : "var(--color-xo-navy)";
  return (
    <svg className={className} viewBox="0 0 400 160" fill="none" aria-hidden="true">
      <motion.path
        d={d}
        stroke={colour}
        strokeWidth="2"
        strokeDasharray="2 9"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }}
      />
      <motion.g
        initial={{ offsetDistance: "0%", opacity: 0 }}
        animate={{ offsetDistance: "100%", opacity: [0, 1, 1] }}
        transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }}
        style={{ offsetPath: `path("${d}")`, offsetRotate: "auto" }}
      >
        <path d="M-9-6 9 0-9 6-5 0Z" fill={light ? "#fff" : "var(--color-xo-coral)"} />
      </motion.g>
    </svg>
  );
}
