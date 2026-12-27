"use client";

import { m, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import { useRef, type MouseEvent } from "react";

import { StarField } from "@/components/animations/StarField";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { assetPath, siteConfig } from "@/config/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const interactive = finePointer && reduceMotion === false;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const headY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const headOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.1]);
  const portraitFade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const footOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const footY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const scrollFade = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = { stiffness: 130, damping: 22, mass: 0.4 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [5, -5]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>): void => {
    if (!interactive) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = (): void => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero"
      aria-label="Introduction"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-spot" aria-hidden="true" />
      <StarField />

      <m.header
        className="hero-head"
        style={reduceMotion ? undefined : { y: headY, opacity: headOpacity }}
      >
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
      </m.header>

      <m.div className="hero-stage" style={reduceMotion ? undefined : { y: stageY }}>
        <m.div
          className="halo-wrap"
          style={reduceMotion ? undefined : { scale: haloScale, opacity: haloOpacity }}
        >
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
        </m.div>
        <m.div
          className="portrait-parallax"
          style={
            reduceMotion
              ? undefined
              : { x: portraitX, y: portraitY, opacity: portraitFade, scale: portraitScale }
          }
        >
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
        </m.div>
      </m.div>

      <m.div
        className="hero-foot-left"
        style={reduceMotion ? undefined : { opacity: footOpacity, y: footY }}
      >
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
      </m.div>

      <m.div
        className="hero-foot-right"
        style={reduceMotion ? undefined : { opacity: footOpacity, y: footY }}
      >
        <div className="hero-foot-inner is-late">
          <SocialLinks showEmail />
        </div>
      </m.div>

      <m.div
        className="hero-scroll"
        style={reduceMotion ? undefined : { opacity: scrollFade }}
        aria-hidden="true"
      >
        <div className="hero-scroll-inner">
          <span className="hero-scroll-line" />
          <span>SCROLL</span>
        </div>
      </m.div>
    </section>
  );
}
