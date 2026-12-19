import type { ReactNode } from "react";

import { DisplayHeading } from "@/components/ui/DisplayHeading";
import type { HeadingParts } from "@/types/portfolio";

interface SectionIntroProps {
  heading: HeadingParts;
  children: ReactNode;
}

export function SectionIntro({ heading, children }: SectionIntroProps) {
  return (
    <div className="sec-intro">
      <DisplayHeading parts={heading} />
      <p>{children}</p>
    </div>
  );
}
