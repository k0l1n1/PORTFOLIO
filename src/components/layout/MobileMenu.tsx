"use client";

import { SocialLinks } from "@/components/ui/SocialLinks";
import { mailtoHref, navItems, siteConfig } from "@/config/site";

interface MobileMenuProps {
  onNavigate: () => void;
}

export function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <div className="mobile-menu" id="mobileMenu">
      <nav aria-label="Mobile">
        <ol>
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={onNavigate}>
                <span>{item.num}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mobile-menu-foot">
        <a href={mailtoHref}>{siteConfig.email}</a>
        <SocialLinks />
      </div>
    </div>
  );
}
