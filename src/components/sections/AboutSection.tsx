import Image from "next/image";

import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutContent } from "@/config/content";
import { assetPath } from "@/config/site";

export function AboutSection() {
  const [captionName, captionMeta] = aboutContent.figureCaption;
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHeader id="about" />

        <div className="about-grid">
          <div className="about-main">
            <DisplayHeading parts={aboutContent.heading} />

            <div className="about-copy">
              {aboutContent.paragraphs.map((paragraph) => (
                <div key={paragraph.slice(0, 32)}>
                  <p>{paragraph}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="about-side">
            <figure className="about-figure">
              <div className="about-img">
                <div className="about-img-parallax">
                  <div className="about-img-inner">
                    <Image
                      src={assetPath("/portrait.jpg")}
                      alt="Kolin Biju Kulangara outdoors"
                      width={1000}
                      height={1333}
                      loading="lazy"
                      sizes="(max-width: 600px) 280px, (max-width: 900px) 240px, 360px"
                    />
                  </div>
                </div>
              </div>
              <figcaption>
                <span>{captionName}</span>
                <span>{captionMeta}</span>
              </figcaption>
            </figure>

            <dl className="about-facts">
              {aboutContent.facts.map((fact) => (
                <div key={fact.term}>
                  <dt>{fact.term}</dt>
                  <dd>{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
