"use client";

import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useRef, type MouseEvent } from "react";

import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const interactive = finePointer && reduceMotion === false;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const headY = useTransform(scrollYProgress, [0, 1], [0, 85]);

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

      <m.header className="hero-head" style={reduceMotion ? undefined : { y: headY }}>
        <h1 className="hero-name">
          <span className="line">
            <span>KOLIN BIJU</span>
          </span>{" "}
          <span className="line">
            <span>KULANGARA</span>
          </span>
        </h1>
        <p className="hero-role">
          DEVELOPER <i>/</i> AI ENTHUSIAST <i>/</i> CREATIVE TECHNOLOGIST
        </p>
      </m.header>

      <m.div className="hero-stage" style={reduceMotion ? undefined : { y: stageY }}>
        <div className="halo" aria-hidden="true">
          <div className="halo-glow" />
          <div className="halo-ring" />
        </div>
        <m.div
          className="portrait-parallax"
          style={reduceMotion ? undefined : { x: portraitX, y: portraitY }}
        >
          <figure className="portrait" id="portrait">
            <Image
              src="/portrait-hero.png"
              alt="Dark side-profile silhouette of Kolin Biju Kulangara"
              width={880}
              height={1184}
              preload
              fetchPriority="high"
              sizes="(max-width: 600px) 100vw, (max-width: 900px) 55vw, 640px"
            />
          </figure>
        </m.div>
      </m.div>

      <div className="hero-foot-left">
        <p className="hero-desc">{siteConfig.heroDescription}</p>
        <a className="hero-cta" href="#projects">
          VIEW SELECTED WORK <ArrowDown aria-hidden="true" />
        </a>
      </div>

      <div className="hero-foot-right">
        <SocialLinks showEmail />
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>SCROLL</span>
      </div>
    </section>
  );
}
