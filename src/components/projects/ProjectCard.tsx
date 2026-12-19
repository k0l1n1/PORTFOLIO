"use client";

import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ActionButton, ActionLink } from "@/components/ui/Action";
import { TagList } from "@/components/ui/TagList";
import type { Project } from "@/types/portfolio";
import { CINEMATIC_EASE } from "@/utils/animation";
import { cn } from "@/utils/cn";

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (caseStudyId: string) => void;
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const titleId = `${project.id}-title`;

  return (
    <m.article
      id={project.id}
      className={cn("project", project.flip && "project-flip")}
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
    >
      <ProjectVisual kind={project.visual.kind} tag={project.visual.tag} />

      <div className="project-body">
        <div className="project-top">
          <span className="project-num">{project.num}</span>
          <span className="project-kind">{project.kind}</span>
        </div>

        <h3 className="project-title" id={titleId}>
          {project.title.lead}
          {project.title.tail ? (
            <>
              {" "}
              <span>/</span> {project.title.tail}
            </>
          ) : null}
        </h3>

        <p className="project-desc">{project.description}</p>
        <TagList tags={project.tags} />

        <div className="project-actions">
          <ActionButton
            variant="solid"
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpenCaseStudy(project.caseStudyId)}
          >
            VIEW CASE STUDY
          </ActionButton>
          <ActionLink variant="ghost" href={project.githubUrl} external>
            GITHUB <ArrowUpRight aria-hidden="true" />
          </ActionLink>
          {project.liveUrl ? (
            <ActionLink variant="ghost" href={project.liveUrl} external>
              LIVE DEMO <ArrowUpRight aria-hidden="true" />
            </ActionLink>
          ) : null}
        </div>
      </div>
    </m.article>
  );
}
