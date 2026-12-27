"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { experienceHeading, experienceIntro, timeline } from "@/config/content";
import type { TimelineEntry } from "@/types/portfolio";
import { CINEMATIC_EASE } from "@/utils/animation";

interface TimelineRowProps {
  entry: TimelineEntry;
  index: number;
}

function TimelineRow({ entry, index }: TimelineRowProps) {
  const rowRef = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 0.92", "end 0.55"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <m.li
      ref={rowRef}
      className="timeline-item"
      initial={{ opacity: 0, x: -26 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: CINEMATIC_EASE, delay: index * 0.04 }}
    >
      <span className="timeline-year">{entry.year}</span>
      <div className="timeline-content">
        <h3>{entry.title}</h3>
        <p>{entry.description}</p>
        <span className="timeline-tag">{entry.tag}</span>
      </div>
      <m.span className="timeline-progress" style={{ scaleX: lineScale }} aria-hidden="true" />
    </m.li>
  );
}

export function ExperienceSection() {
  return (
    <section className="section section-alt" id="experience">
      <div className="wrap">
        <SectionHeader id="experience" />
        <SectionIntro heading={experienceHeading}>{experienceIntro}</SectionIntro>

        <ol className="timeline">
          {timeline.map((entry, index) => (
            <TimelineRow key={`${entry.year}-${entry.title}`} entry={entry} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
