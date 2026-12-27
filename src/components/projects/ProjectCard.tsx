"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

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
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <m.article
      ref={cardRef}
      id={project.id}
      className={cn("project", project.flip && "project-flip")}
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
    >
      <m.div className="project-visual-wrap" style={{ y: visualY }}>
        <ProjectVisual kind={project.visual.kind} tag={project.visual.tag} />
      </m.div>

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

        <m.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: CINEMATIC_EASE, delay: 0.2 }}
        >
          <TagList tags={project.tags} />
        </m.div>

        <m.div
          className="project-actions"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: CINEMATIC_EASE, delay: 0.32 }}
        >
          <ActionButton
            variant="solid"
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpenCaseStudy(project.caseStudyId)}
          >
            VIEW CASE STUDY
          </ActionButton>
          {project.githubUrl && (
            <ActionLink variant="ghost" href={project.githubUrl} external>
              GITHUB <ArrowUpRight aria-hidden="true" />
            </ActionLink>
          )}
          {project.liveUrl ? (
            <ActionLink variant="ghost" href={project.liveUrl} external>
              LIVE DEMO <ArrowUpRight aria-hidden="true" />
            </ActionLink>
          ) : null}
        </m.div>
      </div>
    </m.article>
  );
}
