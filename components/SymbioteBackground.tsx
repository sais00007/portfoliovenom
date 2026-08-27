"use client";

import { useEffect, useRef } from "react";

export default function SymbioteBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Particle node definition
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      color: string;
    }

    const particles: Particle[] = [];
    const particleCount = Math.min(Math.floor(width / 30), 50);

    for (let i = 0; i < particleCount; i++) {
      const isWhite = Math.random() > 0.6;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 0.6,
        alpha: Math.random() * 0.4 + 0.1,
        color: isWhite ? "#FFFFFF" : Math.random() > 0.3 ? "#39A9FF" : "#1677FF",
      });
    }

    let time = 0;

    const render = () => {
      time += 0.006;
      ctx.clearRect(0, 0, width, height);

      // Background ambient deep obsidian gradient
      const radialGradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.3,
        100,
        width * 0.5,
        height * 0.3,
        width * 0.9
      );
      radialGradient.addColorStop(0, "rgba(16, 22, 36, 0.25)");
      radialGradient.addColorStop(0.5, "rgba(7, 8, 12, 0.7)");
      radialGradient.addColorStop(1, "rgba(3, 3, 4, 0.98)");

      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, width, height);

      // Render white organic symbiote vein tendrils
      ctx.beginPath();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";

      for (let i = 0; i < 4; i++) {
        const offset = i * 180;
        ctx.moveTo(0, height * (0.2 + i * 0.2) + Math.sin(time + i) * 40);
        for (let x = 0; x < width; x += 30) {
          const y =
            height * (0.2 + i * 0.2) +
            Math.sin(x * 0.0025 + time + i) * 60 +
            Math.cos((x + offset) * 0.0012) * 35;
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Render secondary blue rim tendril line
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(57, 169, 255, 0.05)";
      ctx.moveTo(width, height * 0.1);
      for (let y = 0; y < height; y += 40) {
        const x = width * 0.85 + Math.sin(y * 0.003 + time * 1.5) * 80;
        ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Render floating particles and neural links
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (0.6 + Math.sin(time * 2 + idx) * 0.4);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Neural link connections
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color === "#FFFFFF" || p2.color === "#FFFFFF"
              ? "rgba(255, 255, 255, 0.03)"
              : "rgba(57, 169, 255, 0.04)";
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-90"
    />
  );
}
