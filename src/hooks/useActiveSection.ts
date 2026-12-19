"use client";

import { useEffect, useState } from "react";

import type { NavSectionId } from "@/types/portfolio";

/**
 * Track which page section crosses the middle of the viewport.
 * Returns `null` while the hero fills the middle of the screen.
 */
export function useActiveSection(sectionIds: readonly NavSectionId[]): NavSectionId | null {
  const [activeId, setActiveId] = useState<NavSectionId | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }

        const current = sections.find((section) => visible.has(section.id));
        if (current) {
          setActiveId(current.id as NavSectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = (): void => {
      if (window.scrollY < window.innerHeight * 0.5) {
        setActiveId(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionIds]);

  return activeId;
}
