import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { experienceHeading, experienceIntro, timeline } from "@/config/content";

export function ExperienceSection() {
  return (
    <section className="section section-alt" id="experience">
      <div className="wrap">
        <Reveal>
          <SectionHeader id="experience" />
        </Reveal>

        <Reveal>
          <SectionIntro heading={experienceHeading}>{experienceIntro}</SectionIntro>
        </Reveal>

        <ol className="timeline">
          {timeline.map((entry, index) => (
            <Reveal
              as="li"
              key={`${entry.year}-${entry.title}`}
              className="timeline-item"
              delay={index * 0.08}
            >
              <span className="timeline-year">{entry.year}</span>
              <div className="timeline-content">
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
                <span className="timeline-tag">{entry.tag}</span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
