import Image from "next/image";

import { Reveal } from "@/components/animations/Reveal";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutContent } from "@/config/content";

export function AboutSection() {
  const [captionName, captionMeta] = aboutContent.figureCaption;

  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal>
          <SectionHeader id="about" />
        </Reveal>

        <div className="about-grid">
          <div className="about-main">
            <Reveal delay={0.05}>
              <DisplayHeading parts={aboutContent.heading} />
            </Reveal>

            <div className="about-copy">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 32)} delay={0.1 + index * 0.08}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="about-side">
            <Reveal as="figure" className="about-figure" delay={0.15}>
              <div className="about-img">
                <Image
                  src="/portrait.jpg"
                  alt="Kolin Biju Kulangara outdoors"
                  width={1000}
                  height={1333}
                  loading="lazy"
                  sizes="(max-width: 600px) 280px, (max-width: 900px) 240px, 360px"
                />
              </div>
              <figcaption>
                <span>{captionName}</span>
                <span>{captionMeta}</span>
              </figcaption>
            </Reveal>

            <dl className="about-facts">
              {aboutContent.facts.map((fact, index) => (
                <Reveal key={fact.term} delay={0.1 + index * 0.08}>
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
