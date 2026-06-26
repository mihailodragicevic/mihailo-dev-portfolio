"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/animations";

/**
 * Slowly rotating 3D point-sphere (fibonacci distribution) drawn on a 2D
 * canvas — gives the hero its "minimal 3D object" without shipping three.js.
 */
export default function WireSphere({
  className,
  points = 220,
}: {
  className?: string;
  points?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let size = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Fibonacci sphere — evenly distributed points
    const pts: Array<[number, number, number]> = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < points; i++) {
      const y = 1 - (i / (points - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push([Math.cos(theta) * radius, y, Math.sin(theta) * radius]);
    }

    const resize = () => {
      size = Math.min(canvas.offsetWidth, canvas.offsetHeight);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let rotY = 0;
    let rotX = 0.35;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const c = size / 2;
      const r = size * 0.38;
      rotY += 0.0022;
      rotX += 0.0006;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (const [px, py, pz] of pts) {
        // rotate around Y then X
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y1 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        // simple perspective + depth-based alpha/size
        const persp = 1 / (1.6 - z2 * 0.5);
        const sx = c + x1 * r * persp;
        const sy = c + y1 * r * persp;
        const depth = (z2 + 1) / 2;

        ctx.beginPath();
        ctx.arc(sx, sy, 0.6 + depth * 1.2, 0, Math.PI * 2);
        const blue = depth > 0.72;
        ctx.fillStyle = blue
          ? `rgba(79, 142, 247, ${0.25 + depth * 0.55})`
          : `rgba(245, 245, 245, ${0.05 + depth * 0.3})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [points]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className ?? ""}`}
    />
  );
}
