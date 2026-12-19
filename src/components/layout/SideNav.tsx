import { navItems } from "@/config/site";
import type { NavSectionId } from "@/types/portfolio";

interface SideNavProps {
  activeId: NavSectionId | null;
}

export function SideNav({ activeId }: SideNavProps) {
  return (
    <nav className="side-nav" aria-label="Primary">
      <ul>
        {navItems.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active ? "is-active" : undefined}
                aria-current={active ? "true" : undefined}
              >
                <span className="nav-num">{item.num}</span>
                <span className="nav-label">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
