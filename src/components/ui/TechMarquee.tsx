import { skillGroups } from "@/config/content";

const TOOLS: readonly string[] = Array.from(
  new Set(
    skillGroups
      .filter((group) => group.category !== "HUMAN SKILLS")
      .flatMap((group) => group.items),
  ),
);

const MARQUEE_ROWS: readonly (readonly string[])[] = [TOOLS, [...TOOLS].reverse()];

/** Decorative two-row ticker of tools and focus areas. */
export function TechMarquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {MARQUEE_ROWS.map((items, rowIndex) => (
        <div
          key={rowIndex}
          className={rowIndex === 0 ? "marquee-track" : "marquee-track is-reverse"}
        >
          {[...items, ...items].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
