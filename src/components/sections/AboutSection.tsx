"use client";

import { m, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import { Reveal } from "@/components/animations/Reveal";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutContent } from "@/config/content";
import { assetPath } from "@/config/site";
import { CINEMATIC_EASE } from "@/utils/animation";

export function AboutSection() {
  const [captionName, captionMeta] = aboutContent.figureCaption;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6.5%", "6.5%"]);

  return (
    <section ref={sectionRef} className="section" id="about">
      <div className="wrap">
        <SectionHeader id="about" />

        <div className="about-grid">
          <div className="about-main">
            <DisplayHeading parts={aboutContent.heading} />

            <div className="about-copy">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <Reveal
                  key={paragraph.slice(0, 32)}
                  delay={0.08 + index * 0.08}
                  y={24}
                  blur
                  amount={0.2}
                >
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="about-side">
            <Reveal as="figure" className="about-figure" delay={0.12} y={34} amount={0.2}>
              <div className="about-img">
                <m.div className="about-img-parallax" style={{ y: imageY }}>
                  <m.div
                    className="about-img-inner"
                    initial={{ scale: 1.16 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.5, ease: CINEMATIC_EASE }}
                  >
                    <Image
                      src={assetPath("/portrait.jpg")}
                      alt="Kolin Biju Kulangara outdoors"
                      width={1000}
                      height={1333}
                      loading="lazy"
                      sizes="(max-width: 600px) 280px, (max-width: 900px) 240px, 360px"
                    />
                  </m.div>
                </m.div>
              </div>
              <figcaption>
                <span>{captionName}</span>
                <span>{captionMeta}</span>
              </figcaption>
            </Reveal>

            <dl className="about-facts">
              {aboutContent.facts.map((fact, index) => (
                <Reveal
                  key={fact.term}
                  delay={0.08 + index * 0.07}
                  y={0}
                  x={24}
                  amount={0.4}
                  duration={0.8}
                >
                  <dt>{fact.term}</dt>
                  <dd>{fact.detail}</dd>
                </Reveal>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
