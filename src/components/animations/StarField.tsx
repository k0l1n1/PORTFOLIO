"use client";
import { useEffect, useRef } from "react";
import { assetPath } from "@/config/site";

function nextMeteor(start: number) {
  return {
    start,
    duration: 0.75 + Math.random() * 0.55,
    fromLeft: Math.random() < 0.5,
    height: 0.04 + Math.random() * 0.27,
    angle: 0.35 + Math.random() * 0.48,
    distance: 0.32 + Math.random() * 0.16,
  };
}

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
    // Use the same visible-time clock as the stars so hidden tabs never queue meteors.
    let meteor = nextMeteor(1.5 + Math.random() * 2);
    const drawMeteor = () => {
      if (silhouette || motion.matches || elapsed < meteor.start) return;
      const progress = (elapsed - meteor.start) / meteor.duration;
      if (progress >= 1) {
        meteor = nextMeteor(elapsed + 3 + Math.random() * 5);
        return;
      }

      const distance = Math.min(width, height * 1.6) * meteor.distance;
      const tail = Math.min(145, distance * 0.42);
      ctx.save();
      ctx.translate(width * (meteor.fromLeft ? 0.045 : 0.955), height * meteor.height);
      ctx.rotate(meteor.fromLeft ? meteor.angle : Math.PI - meteor.angle);
      ctx.translate(distance * progress, 0);
      ctx.globalAlpha = Math.sin(progress * Math.PI) ** 0.7;
      const streak = ctx.createLinearGradient(-tail, 0, 0, 0);
      streak.addColorStop(0, "transparent");
      streak.addColorStop(0.68, "rgba(255,255,255,0.3)");
      streak.addColorStop(1, "white");
      ctx.fillStyle = streak;
      ctx.beginPath();
      ctx.moveTo(-tail, 0);
      ctx.lineTo(0, -1);
      ctx.lineTo(0, 1);
      ctx.fill();

      ctx.shadowColor = "white";
      ctx.shadowBlur = 8;
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(0, 0, 1.65, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    };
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
      drawMeteor();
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
