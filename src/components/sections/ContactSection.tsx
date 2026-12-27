import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/sections/ContactForm";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contactHeading } from "@/config/content";
import { mailtoHref, siteConfig, socialLinks } from "@/config/site";

export function ContactSection() {
  return (
    <section className="section section-alt contact" id="contact">
      <div className="wrap">
        <SectionHeader id="contact" />

        <DisplayHeading parts={contactHeading} className="contact-heading" breakBeforeEmphasis />

        <div className="contact-grid">
          <div className="contact-direct">
            <span className="meta-key">EMAIL ME DIRECTLY</span>
            <a className="contact-email" href={mailtoHref}>
              {siteConfig.email}
            </a>
            <div className="contact-links">
              {socialLinks.map((link) => (
                <a key={link.platform} href={link.href} target="_blank" rel="noopener noreferrer">
                  <BrandIcon platform={link.platform} /> {link.label.toUpperCase()}{" "}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
