import { Mail } from "lucide-react";

import { BrandIcon } from "@/components/ui/BrandIcon";
import { mailtoHref, socialLinks } from "@/config/site";
import type { SocialLink } from "@/types/portfolio";
import { cn } from "@/utils/cn";

interface SocialLinksProps {
  links?: readonly SocialLink[];
  className?: string;
  /** Icon-only links get an aria-label; labelled links show visible text. */
  labelled?: boolean;
  showEmail?: boolean;
}

export function SocialLinks({
  links = socialLinks,
  className,
  labelled = false,
  showEmail = false,
}: SocialLinksProps) {
  return (
    <div className={cn("socials", className)}>
      {links.map((link) => (
        <a
          key={link.platform}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labelled ? undefined : link.label}
        >
          <BrandIcon platform={link.platform} />
          {labelled ? <span>{link.label}</span> : null}
        </a>
      ))}
      {showEmail ? (
        <a href={mailtoHref} aria-label="Email">
          <Mail aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
