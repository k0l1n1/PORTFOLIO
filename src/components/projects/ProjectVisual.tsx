import type { ComponentType } from "react";

import { BrightloopVisual } from "@/components/projects/visuals/BrightloopVisual";
import { ClipMaxVisual } from "@/components/projects/visuals/ClipMaxVisual";
import { GainVisual } from "@/components/projects/visuals/GainVisual";
import { HexGuardVisual } from "@/components/projects/visuals/HexGuardVisual";
import { MilletVisual } from "@/components/projects/visuals/MilletVisual";
import { MobilityVisual } from "@/components/projects/visuals/MobilityVisual";
import { PeakcutVisual } from "@/components/projects/visuals/PeakcutVisual";
import type { ProjectVisualKind } from "@/types/portfolio";

const VISUALS: Record<ProjectVisualKind, ComponentType> = {
  hexguard: HexGuardVisual,
  gain: GainVisual,
  peakcut: PeakcutVisual,
  mobility: MobilityVisual,
  clipmax: ClipMaxVisual,
  millet: MilletVisual,
  brightloop: BrightloopVisual,
};

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  tag: string;
}

export function ProjectVisual({ kind, tag }: ProjectVisualProps) {
  const Visual = VISUALS[kind];

  return (
    <div className="project-visual" aria-hidden="true">
      <Visual />
      <span className="visual-tag">{tag}</span>
    </div>
  );
}
