"use client";
import { useEffect, useRef } from "react";
import { assetPath } from "@/config/site";

export function StarField({ silhouette = false }: { silhouette?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stars = Array.from({ length: 600 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.4 + Math.random() ** 3,
      phase: Math.random() * Math.PI * 2,
      bright: i % 37 === 0,
    }));
    let width = 0,
      height = 0,
      frame = 0,
      visible = false,
      last = 0,
      elapsed = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const count = Math.min(
        stars.length,
        Math.ceil((width * height) / (silhouette ? 1200 : 1900)),
      );
      ctx.fillStyle = "#fff";
      for (let i = 0; i < count; i++) {
        const { x, y, size, phase, bright } = stars[i];
        const speed = size * (silhouette ? 1.45 : 1);
        const px =
          (((x * width + elapsed * speed * (silhouette ? -5 : 4)) % width) + width) % width;
        const py = (((y * height - elapsed * speed * 6) % height) + height) % height;
        ctx.globalAlpha =
          (0.51 + 0.27 * Math.sin(phase + elapsed * speed)) * (silhouette ? 1 : 0.84);
        if (bright) {
          ctx.shadowColor = "white";
          ctx.shadowBlur = 5;
          ctx.fillRect(px - 0.28, py - 3, 0.56, 6);
          ctx.fillRect(px - 3, py - 0.28, 6, 0.56);
        }
        ctx.beginPath();
        ctx.arc(px, py, bright ? 1.15 : size * 0.77, 0, 2 * Math.PI);
        ctx.fill();
        if (bright) ctx.shadowBlur = 0;
      }
    };
    const tick = (now: number) => {
      if (now - last >= 1000 / 30) {
        elapsed += Math.min(now - last, 100) / 1000;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      draw();
      if (!motion.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    resize.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [silhouette]);
  return (
    <canvas
      className="star-field"
      ref={ref}
      aria-hidden="true"
      style={silhouette ? { maskImage: `url("${assetPath("/portrait-hero.png")}")` } : undefined}
    />
  );
}
