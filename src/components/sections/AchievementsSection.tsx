"use client";

import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { achievement } from "@/config/content";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { CINEMATIC_EASE } from "@/utils/animation";

const RANK_TARGET = Number.parseInt(achievement.rank, 10);
const RANK_DIGITS = achievement.rank.length;
const COUNT_DURATION = 1300;

function formatRank(value: number): string {
  return String(value).padStart(RANK_DIGITS, "0");
}

export function AchievementsSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.35 });
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [rank, setRank] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) {
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number): void => {
      const progress = Math.min((now - start) / COUNT_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setRank(Math.round(RANK_TARGET * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion]);

  return (
    <section className="section" id="achievements">
      <div className="wrap">
        <SectionHeader id="achievements" />

        <m.div
          ref={cardRef}
          className="achievement"
          data-rank={achievement.rank}
          initial={{ opacity: 0, y: 46, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: CINEMATIC_EASE }}
        >
          <div className="achievement-label">
            <span>{achievement.eyebrow[0]}</span>
            <span>{achievement.eyebrow[1]}</span>
          </div>

          <div className="achievement-stat">
            <span className="stat-big">
              {formatRank(reduceMotion ? RANK_TARGET : rank)}
              <span className="stat-sup">{achievement.rankSuffix}</span>
            </span>
            <span className="stat-divider" aria-hidden="true" />
            <span className="stat-side">
              {achievement.rankLabel}
              <small>{achievement.rankDetail}</small>
            </span>
          </div>

          <div className="achievement-meta">
            {achievement.meta.map((item, index) => (
              <m.div
                key={item.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: CINEMATIC_EASE, delay: 0.25 + index * 0.1 }}
              >
                <span className="meta-key">{item.key}</span>
                <span className="meta-val">
                  {item.link ? <a href={item.link.href}>{item.link.label}</a> : item.value}
                </span>
              </m.div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
