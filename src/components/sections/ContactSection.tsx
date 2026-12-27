import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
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
          <Reveal className="contact-direct" delay={0.08} y={22} x={-22} amount={0.2}>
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
          </Reveal>

          <Reveal delay={0.16} y={26} blur amount={0.12}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
