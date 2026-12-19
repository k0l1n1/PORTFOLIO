"use client";

import { m, type Variants } from "framer-motion";

import { SocialLinks } from "@/components/ui/SocialLinks";
import { mailtoHref, navItems, siteConfig } from "@/config/site";
import { CINEMATIC_EASE } from "@/utils/animation";

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.06 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: CINEMATIC_EASE } },
};

interface MobileMenuProps {
  onNavigate: () => void;
}

export function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <m.div
      className="mobile-menu"
      id="mobileMenu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25, ease: "easeOut" } }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <nav aria-label="Mobile">
        <m.ol variants={listVariants} initial="hidden" animate="visible">
          {navItems.map((item) => (
            <m.li key={item.id} variants={itemVariants}>
              <a href={`#${item.id}`} onClick={onNavigate}>
                <span>{item.num}</span>
                {item.label}
              </a>
            </m.li>
          ))}
        </m.ol>
      </nav>
      <div className="mobile-menu-foot">
        <a href={mailtoHref}>{siteConfig.email}</a>
        <SocialLinks />
      </div>
    </m.div>
  );
}
