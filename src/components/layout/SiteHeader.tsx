"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/layout/BrandMark";
import { MenuToggle } from "@/components/layout/MenuToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SideNav } from "@/components/layout/SideNav";
import { navItems } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollLock } from "@/hooks/useScrollLock";

const SECTION_IDS = navItems.map((item) => item.id);

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeId = useActiveSection(SECTION_IDS);

  useScrollLock(menuOpen);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const handleBreakpointChange = (event: MediaQueryListEvent): void => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };
    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () => desktopQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a
        className="brand"
        href="#hero"
        aria-label="Kolin Biju Kulangara — back to top"
        onClick={closeMenu}
      >
        <BrandMark />
      </a>

      <MenuToggle open={menuOpen} onToggle={toggleMenu} buttonRef={toggleRef} />
      <SideNav activeId={activeId} />

      <AnimatePresence>{menuOpen ? <MobileMenu onNavigate={closeMenu} /> : null}</AnimatePresence>
    </>
  );
}
