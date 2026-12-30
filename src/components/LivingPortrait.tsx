"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function LivingPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 28, stiffness: 160 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.2, -2.2]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-end justify-center w-full h-full select-none"
      style={{ perspective: "1200px" }}
    >
      {/* Warm architectural rim glow behind the portrait, matching the reference studio lighting */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-[#EA580C]/45 via-[#F97316]/25 to-transparent blur-2xl pointer-events-none"
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-[290px] sm:w-[340px] lg:w-[390px] xl:w-[420px] aspect-[3/4] rounded-[28px] overflow-hidden shadow-[0_32px_80px_-15px_rgba(154,52,18,0.45)] ring-2 ring-white/40 bg-[#C2410C]"
      >
        {/* Subtle breathing + micro-sway wrapper (never alters facial features or proportions) */}
        <div className="w-full h-full animate-living-breath">
          <div className="w-full h-full animate-living-sway">
            {/* Original unmodified personal photograph */}
            <img
              src={portfolioData.personal.photoSrc}
              alt={`${portfolioData.personal.name} — ${portfolioData.personal.role}`}
              className="w-full h-full object-cover object-top"
              draggable={false}
            />
          </div>
        </div>

        {/* Subtle ambient warm edge sheen — kept strictly to perimeter so face remains 100% clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/35 via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-y-10 -left-10 w-1/3 pointer-events-none bg-gradient-to-r from-[#F97316]/25 to-transparent blur-xl animate-rim-sweep"
        />

        {/* Minimalist identity pill at bottom-left of frame */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#9A3412]/80 backdrop-blur-md border border-white/25">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-white">
              {portfolioData.personal.name}
            </p>
            <p className="text-[11px] text-orange-200/90">
              {portfolioData.personal.role}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-orange-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse" />
            Verified
          </span>
        </div>
      </motion.div>
    </div>
  );
}
