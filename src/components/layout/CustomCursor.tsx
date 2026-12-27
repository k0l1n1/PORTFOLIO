"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";

const INTERACTIVE_SELECTOR = "a, button, .project, .achievement, input, textarea, [data-dialog]";

function asElement(target: EventTarget | null): Element | null {
  return target instanceof Element ? target : null;
}

/** Desktop-only cursor dot and trailing ring. Off for touch and reduced motion. */
export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = finePointer && !reduceMotion;

  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = { stiffness: 320, damping: 32, mass: 0.55 };
  const ringX = useSpring(x, spring);
  const ringY = useSpring(y, spring);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const root = document.documentElement;
    let started = false;

    const handleMove = (event: MouseEvent): void => {
      x.set(event.clientX);
      y.set(event.clientY);
      if (!started) {
        started = true;
        ringX.jump(event.clientX);
        ringY.jump(event.clientY);
        root.classList.add("has-cursor");
      }
    };

    const handleLeave = (): void => {
      root.classList.remove("has-cursor");
      setHovering(false);
    };
    const handleEnter = (): void => {
      if (started) {
        root.classList.add("has-cursor");
      }
    };

    const handleOver = (event: MouseEvent): void => {
      if (asElement(event.target)?.closest(INTERACTIVE_SELECTOR)) {
        setHovering(true);
      }
    };

    const handleOut = (event: MouseEvent): void => {
      const fromInteractive = asElement(event.target)?.closest(INTERACTIVE_SELECTOR);
      const toInteractive = asElement(event.relatedTarget)?.closest(INTERACTIVE_SELECTOR);
      if (fromInteractive && !toInteractive) {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      root.classList.remove("has-cursor");
      setHovering(false);
    };
  }, [enabled, ringX, ringY, x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <m.div className="cursor-dot" style={{ x, y }} aria-hidden="true" />
      <m.div
        className={hovering ? "cursor-ring is-hover" : "cursor-ring"}
        style={{ x: ringX, y: ringY }}
        aria-hidden="true"
      />
    </>
  );
}
