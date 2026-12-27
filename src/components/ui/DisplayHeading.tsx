import { Fragment } from "react";

import type { HeadingParts } from "@/types/portfolio";
import { cn } from "@/utils/cn";

interface DisplayHeadingProps {
  parts: HeadingParts;
  className?: string;
  /** Put the outlined emphasis on its own line. */
  breakBeforeEmphasis?: boolean;
}

function toWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

function splitHeading(parts: HeadingParts): {
  prefix: string[];
  emphasis: string[];
  suffix: string[];
} {
  const prefix = toWords(parts.prefix);
  let emphasis = toWords(parts.emphasis);
  let suffix = parts.suffix ?? "";

  // Leading punctuation (for example ", HONEST") stays attached to the emphasis word.
  const leading = suffix.match(/^\s*([,.;:!?]+)/);
  if (leading && emphasis.length > 0) {
    emphasis = [...emphasis.slice(0, -1), `${emphasis[emphasis.length - 1]}${leading[1]}`];
    suffix = suffix.slice(leading[0].length);
  }

  return { prefix, emphasis, suffix: toWords(suffix) };
}

export function DisplayHeading({
  parts,
  className,
  breakBeforeEmphasis = false,
}: DisplayHeadingProps) {
  const { prefix, emphasis, suffix } = splitHeading(parts);

  const renderWords = (words: readonly string[], isEmphasis: boolean) =>
    words.map((word, index) => {
      return (
        <Fragment key={`${word}-${index}`}>
          <span className="split-word">
            <span className="split-word-inner">{isEmphasis ? <em>{word}</em> : word}</span>
          </span>{" "}
        </Fragment>
      );
    });

  return (
    <h2 className={cn("display", className)}>
      {renderWords(prefix, false)}
      {breakBeforeEmphasis ? <br /> : null}
      {renderWords(emphasis, true)}
      {suffix.length > 0 ? renderWords(suffix, false) : null}
    </h2>
  );
}
