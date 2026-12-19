"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, type MouseEvent } from "react";

import { ActionLink } from "@/components/ui/Action";
import { TagList } from "@/components/ui/TagList";
import { useScrollLock } from "@/hooks/useScrollLock";
import type { CaseStudy } from "@/types/portfolio";

const TITLE_ID = "case-study-title";

interface CaseStudyDialogProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

/**
 * Native modal <dialog>: the browser provides focus trapping, Escape handling
 * and an inert background. Content stays mounted until the close event fires.
 */
export function CaseStudyDialog({ caseStudy, onClose }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = caseStudy !== null;

  useScrollLock(open);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, caseStudy]);

  const requestClose = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>): void => {
    if (event.target === dialogRef.current) {
      requestClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id={caseStudy?.id}
      className="case-study"
      aria-labelledby={TITLE_ID}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {caseStudy ? (
        <>
          <button
            className="dialog-close"
            type="button"
            aria-label="Close case study"
            onClick={requestClose}
          >
            <X aria-hidden="true" />
          </button>
          <div className="case-inner">
            <header className="case-head">
              <span className="project-num">{caseStudy.num}</span>
              <span className="project-kind">{caseStudy.kind}</span>
            </header>
            <h2 id={TITLE_ID}>{caseStudy.title}</h2>
            <p className="case-lead">{caseStudy.lead}</p>
            <div className="case-grid">
              {caseStudy.blocks.map((block) => (
                <div key={block.title}>
                  <h3>{block.title}</h3>
                  {block.kind === "text" ? (
                    <p>{block.body}</p>
                  ) : (
                    <ul className="case-list">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <TagList tags={caseStudy.tags} />
            <div className="project-actions">
              <ActionLink variant="ghost" href={caseStudy.githubUrl} external>
                SEE GITHUB <ArrowUpRight aria-hidden="true" />
              </ActionLink>
              {caseStudy.liveUrl ? (
                <ActionLink variant="ghost" href={caseStudy.liveUrl} external>
                  LIVE DEMO <ArrowUpRight aria-hidden="true" />
                </ActionLink>
              ) : null}
              {caseStudy.showContactCta ? (
                <ActionLink variant="solid" href="#contact" onClick={requestClose}>
                  START A CONVERSATION
                </ActionLink>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
