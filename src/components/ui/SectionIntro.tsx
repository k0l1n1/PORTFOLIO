"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

import { DisplayHeading } from "@/components/ui/DisplayHeading";
import type { HeadingParts } from "@/types/portfolio";
import { CINEMATIC_EASE } from "@/utils/animation";

interface SectionIntroProps {
  heading: HeadingParts;
  children: ReactNode;
}

export function SectionIntro({ heading, children }: SectionIntroProps) {
  return (
    <div className="sec-intro">
      <DisplayHeading parts={heading} />
      <m.p
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: CINEMATIC_EASE, delay: 0.25 }}
      >
        {children}
      </m.p>
    </div>
  );
}
