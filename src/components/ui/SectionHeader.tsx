import { navItemById } from "@/config/site";
import type { NavSectionId } from "@/types/portfolio";

interface SectionHeaderProps {
  id: NavSectionId;
}

export function SectionHeader({ id }: SectionHeaderProps) {
  const item = navItemById[id];

  return (
    <header className="sec-head">
      <span className="sec-num">{item.num}</span>
      <span className="sec-label">{item.label}</span>
      <span className="sec-line" aria-hidden="true" />
    </header>
  );
}
