import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { experienceHeading, experienceIntro, timeline } from "@/config/content";
import type { TimelineEntry } from "@/types/portfolio";

interface TimelineRowProps {
  entry: TimelineEntry;
}

function TimelineRow({ entry }: TimelineRowProps) {
  return (
    <li className="timeline-item">
      <span className="timeline-year">{entry.year}</span>
      <div className="timeline-content">
        <h3>{entry.title}</h3>
        <p>{entry.description}</p>
        <span className="timeline-tag">{entry.tag}</span>
      </div>
      <span className="timeline-progress" aria-hidden="true" />
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section className="section section-alt" id="experience">
      <div className="wrap">
        <SectionHeader id="experience" />
        <SectionIntro heading={experienceHeading}>{experienceIntro}</SectionIntro>

        <ol className="timeline">
          {timeline.map((entry) => (
            <TimelineRow key={`${entry.year}-${entry.title}`} entry={entry} />
          ))}
        </ol>
      </div>
    </section>
  );
}
