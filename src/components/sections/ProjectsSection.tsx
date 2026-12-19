"use client";

import { useCallback, useState } from "react";

import { Reveal } from "@/components/animations/Reveal";
import { CaseStudyDialog } from "@/components/projects/CaseStudyDialog";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { projectsHeading, projectsIntro } from "@/config/content";
import { caseStudies, earlierProjects, projects } from "@/config/projects";
import type { CaseStudy } from "@/types/portfolio";

const CASE_STUDY_BY_ID = new Map<string, CaseStudy>(
  caseStudies.map((caseStudy) => [caseStudy.id, caseStudy]),
);

export function ProjectsSection() {
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const activeCase = activeCaseId ? (CASE_STUDY_BY_ID.get(activeCaseId) ?? null) : null;

  const openCaseStudy = useCallback((caseStudyId: string) => {
    setActiveCaseId(caseStudyId);
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveCaseId(null);
  }, []);

  return (
    <section className="section section-alt" id="projects">
      <div className="wrap">
        <Reveal>
          <SectionHeader id="projects" />
        </Reveal>

        <Reveal>
          <SectionIntro heading={projectsHeading}>{projectsIntro}</SectionIntro>
        </Reveal>

        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpenCaseStudy={openCaseStudy} />
        ))}

        <Reveal className="more-work">
          <span className="more-label">EARLIER &amp; ONGOING</span>
          <ul>
            {earlierProjects.map((item) => (
              <li key={item.name}>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <span>{item.name}</span>
                    <span>{item.meta}</span>
                  </a>
                ) : (
                  <>
                    <span>{item.name}</span>
                    <span>{item.meta}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <CaseStudyDialog caseStudy={activeCase} onClose={closeCaseStudy} />
    </section>
  );
}
