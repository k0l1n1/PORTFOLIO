"use client";

import { m, type Variants } from "framer-motion";

import { navItemById } from "@/config/site";
import type { NavSectionId } from "@/types/portfolio";
import { CINEMATIC_EASE } from "@/utils/animation";

interface SectionHeaderProps {
  id: NavSectionId;
}

const headVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: CINEMATIC_EASE } },
};

const lineVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.2, ease: CINEMATIC_EASE } },
};

export function SectionHeader({ id }: SectionHeaderProps) {
  const item = navItemById[id];

  return (
    <m.header
      className="sec-head"
      variants={headVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
    >
      <m.span className="sec-num" variants={itemVariants}>
        {item.num}
      </m.span>
      <m.span className="sec-label" variants={itemVariants}>
        {item.label}
      </m.span>
      <m.span className="sec-line" aria-hidden="true" variants={lineVariants} />
    </m.header>
  );
}
