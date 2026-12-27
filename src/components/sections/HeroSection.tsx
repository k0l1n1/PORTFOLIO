import { ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import { StarField } from "@/components/animations/StarField";

import { SocialLinks } from "@/components/ui/SocialLinks";
import { assetPath, siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <div className="hero-spot" aria-hidden="true" />
      <header className="hero-head">
        <h1 className="hero-name">
          <span className="line">
            <span>KOLIN BIJU</span>
          </span>{" "}
          <span className="line">
            <span>KULANGARA</span>
          </span>
        </h1>
        <p className="hero-role">
          SOFTWARE DEVELOPER <i>/</i> APPLIED AI
        </p>
      </header>
      <StarField />
      <div className="hero-stage">
        <div className="halo-wrap">
          <div className="halo" aria-hidden="true">
            <div className="halo-glow" />
            <div className="halo-ring" />
            <svg className="orbit" viewBox="0 0 100 100" fill="none">
              <circle
                cx="50"
                cy="50"
                r="49"
                stroke="currentColor"
                strokeWidth=".16"
                pathLength="1"
              />
              <circle cx="99" cy="50" r=".65" fill="currentColor" />
            </svg>
          </div>
        </div>
        <div className="portrait-parallax">
          <figure className="portrait" id="portrait">
            <Image
              src={assetPath("/portrait-hero.png")}
              alt="Dark side-profile silhouette of Kolin Biju Kulangara"
              width={880}
              height={1184}
              preload
              fetchPriority="high"
              sizes="(max-width: 600px) 100vw, (max-width: 900px) 55vw, 640px"
            />
            <StarField silhouette />
          </figure>
        </div>
      </div>
      <div className="hero-foot-left">
        <div className="hero-foot-inner">
          <p className="hero-desc">{siteConfig.heroDescription}</p>
          <div className="hero-links">
            <a className="hero-cta" href="#projects">
              PROJECTS <ArrowDown aria-hidden="true" />
            </a>
            <a className="hero-cta" download href={assetPath("/Kolin-Biju-Kulangara.pdf")}>
              DOWNLOAD RÉSUMÉ <Download aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-foot-right">
        <div className="hero-foot-inner is-late">
          <SocialLinks showEmail />
        </div>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <div className="hero-scroll-inner">
          <span className="hero-scroll-line" />
          <span>SCROLL</span>
        </div>
      </div>
    </section>
  );
}
