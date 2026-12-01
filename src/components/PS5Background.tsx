"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePS5 } from "@/context/PS5Context";
import { getYoutubeVerticalThumb } from "@/data/portfolio";

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
}

export function PS5Background() {
  const { activeTab, selectedVideo, selectedLink } = usePS5();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const glowPrimary =
    activeTab === "portafolio"
      ? selectedVideo.ambientGlow
      : selectedLink.ambientGlow;
  const glowSecondary =
    activeTab === "portafolio"
      ? selectedVideo.ambientSecondary
      : selectedLink.ambientSecondary;
  const bgKey =
    activeTab === "portafolio" ? selectedVideo.id : selectedLink.id;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const count = Math.min(36, Math.max(18, Math.floor(width / 48)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.3) * 0.22,
      vy: -(Math.random() * 0.22 + 0.05),
      alpha: Math.random() * 0.35 + 0.08,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.004,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -8) p.y = height + 8;
        if (p.x > width + 8) p.x = -8;
        if (p.x < -8) p.x = width + 8;

        const a = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210, 228, 255, ${a.toFixed(3)})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070B14]"
    >
      {/* Base Midnight Gradient (#070B14 -> #0D1629) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #070B14 0%, #0A1120 48%, #0D1629 100%)",
        }}
      />

      {/* Dynamic Ambient Atmosphere reacting to selected item */}
      <motion.div
        className="absolute -top-[15%] right-[-8%] h-[95vh] w-[75vw] rounded-full blur-[150px]"
        animate={{
          background: `radial-gradient(circle, ${glowPrimary}CC 0%, ${glowSecondary}66 48%, transparent 75%)`,
        }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      />

      {/* Soft Right-Side Artwork Atmospheric Bleed (PS5 Hero Wash) */}
      <AnimatePresence mode="sync">
        {activeTab === "portafolio" && (
          <motion.div
            key={bgKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.24 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="absolute top-0 right-0 h-full w-[62vw] overflow-hidden"
            style={{
              maskImage:
                "radial-gradient(ellipse 80% 78% at 74% 48%, black 15%, transparent 72%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 78% at 74% 48%, black 15%, transparent 72%)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getYoutubeVerticalThumb(selectedVideo.youtubeId)}
              alt=""
              className="h-full w-full scale-125 object-cover object-center blur-[72px] saturate-150"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left & Bottom Cinematic Fade for crisp floating SST typography */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #070B14 0%, rgba(7,11,20,0.82) 38%, rgba(7,11,20,0.22) 72%, rgba(7,11,20,0.55) 100%), linear-gradient(0deg, #070B14 0%, rgba(7,11,20,0.55) 24%, transparent 58%)",
        }}
      />

      {/* Subtle PS5 Top-Right Horizon Light Sheen */}
      <div
        className="absolute -top-28 right-[-5%] h-[260px] w-[780px] rotate-[-6deg] opacity-20 blur-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(120,175,255,0.55) 50%, transparent 100%)",
        }}
      />

      {/* Subtle Floating PS5 Motes */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
