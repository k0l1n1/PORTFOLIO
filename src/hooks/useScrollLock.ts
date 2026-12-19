"use client";

import { useEffect } from "react";

import { lockScroll } from "@/utils/scrollLock";

/** Freeze page scrolling while `active` is true. */
export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) {
      return;
    }
    return lockScroll();
  }, [active]);
}
