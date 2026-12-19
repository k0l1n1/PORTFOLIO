import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { skillGroups, skillsHeading, skillsIntro } from "@/config/content";

export function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <Reveal>
          <SectionHeader id="skills" />
        </Reveal>

        <Reveal>
          <SectionIntro heading={skillsHeading}>{skillsIntro}</SectionIntro>
        </Reveal>

        <div className="skills-list">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} className="skill-row" delay={0.02 + index * 0.04}>
              <span className="skill-cat">{group.category}</span>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
