"use client";

import { m, type Variants } from "framer-motion";
import { Fragment } from "react";

import type { HeadingParts } from "@/types/portfolio";
import { CINEMATIC_EASE } from "@/utils/animation";
import { cn } from "@/utils/cn";

interface DisplayHeadingProps {
  parts: HeadingParts;
  className?: string;
  /** Put the outlined emphasis on its own line. */
  breakBeforeEmphasis?: boolean;
}

const headingVariants: Variants = {
  hidden: {},
  visible: {},
};

const wordVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (delay: number) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.9, ease: CINEMATIC_EASE, delay },
  }),
};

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
  let order = 0;

  const renderWords = (words: readonly string[], isEmphasis: boolean) =>
    words.map((word, index) => {
      const delay = order++ * 0.05;
      return (
        <Fragment key={`${word}-${index}`}>
          <span className="split-word">
            <m.span className="split-word-inner" variants={wordVariants} custom={delay}>
              {isEmphasis ? <em>{word}</em> : word}
            </m.span>
          </span>{" "}
        </Fragment>
      );
    });

  return (
    <m.h2
      className={cn("display", className)}
      variants={headingVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {renderWords(prefix, false)}
      {breakBeforeEmphasis ? <br /> : null}
      {renderWords(emphasis, true)}
      {suffix.length > 0 ? renderWords(suffix, false) : null}
    </m.h2>
  );
}
