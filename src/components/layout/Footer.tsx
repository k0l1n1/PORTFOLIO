import { ArrowUp } from "lucide-react";

import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© 2026 KOLIN BIJU KULANGARA</span>
        <span>{siteConfig.footerTagline}</span>
        <a href="#hero">
          BACK TO TOP <ArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
