"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

import { CINEMATIC_EASE } from "@/utils/animation";
import { cn } from "@/utils/cn";

export type RevealTag = "div" | "figure" | "li" | "ol" | "article" | "header" | "span";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before the reveal starts. */
  delay?: number;
  /** Vertical travel distance in pixels. */
  y?: number;
  /** Horizontal travel distance in pixels. */
  x?: number;
  /** Starting scale for zoom reveals. */
  scale?: number;
  /** Start from a soft blur for an editorial focus pull. */
  blur?: boolean;
  /** Transition duration in seconds. */
  duration?: number;
  /** Fraction of the element that must be visible before it animates. */
  amount?: number;
  as?: RevealTag;
}

/** Fade, rise and optional blur/focus reveal that plays once on scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  x = 0,
  scale = 1,
  blur = false,
  duration = 0.9,
  amount = 0.12,
  as = "div",
}: RevealProps) {
  const MotionTag = m[as] as typeof m.div;

  return (
    <MotionTag
      className={cn(className)}
      initial={{
        opacity: 0,
        x,
        y,
        scale,
        ...(blur ? { filter: "blur(10px)" } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        ...(blur ? { filter: "blur(0px)" } : {}),
      }}
      viewport={{ once: true, amount }}
      transition={{ duration, ease: CINEMATIC_EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}
