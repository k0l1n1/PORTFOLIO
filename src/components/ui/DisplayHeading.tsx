import type { HeadingParts } from "@/types/portfolio";
import { cn } from "@/utils/cn";

interface DisplayHeadingProps {
  parts: HeadingParts;
  className?: string;
  /** Put the outlined emphasis on its own line. */
  breakBeforeEmphasis?: boolean;
}

export function DisplayHeading({
  parts,
  className,
  breakBeforeEmphasis = false,
}: DisplayHeadingProps) {
  return (
    <h2 className={cn("display", className)}>
      {parts.prefix}
      {breakBeforeEmphasis ? <br /> : " "}
      <em>{parts.emphasis}</em>
      {parts.suffix}
    </h2>
  );
}
