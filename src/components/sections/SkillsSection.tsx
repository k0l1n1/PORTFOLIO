import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { skillGroups, skillsHeading, skillsIntro } from "@/config/content";

export function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHeader id="skills" />
        <SectionIntro heading={skillsHeading}>{skillsIntro}</SectionIntro>

        <div className="skills-list">
          {skillGroups.map((group) => (
            <div key={group.category} className="skill-row">
              <span className="skill-cat">{group.category}</span>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
