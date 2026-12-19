"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

import { CINEMATIC_EASE } from "@/utils/animation";
import { cn } from "@/utils/cn";

export type RevealTag = "div" | "figure" | "li" | "ol" | "article" | "header";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before the reveal starts. */
  delay?: number;
  /** Vertical travel distance in pixels. */
  y?: number;
  as?: RevealTag;
}

/** Fade-and-rise element that animates once when it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 30, as = "div" }: RevealProps) {
  const MotionTag = m[as] as typeof m.div;

  return (
    <MotionTag
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: CINEMATIC_EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}
