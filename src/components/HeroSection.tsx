"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import LivingPortrait from "./LivingPortrait";

const HeroScene3D = dynamic(() => import("./three/HeroScene3D"), {
  ssr: false,
});

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#EA580C]"
    >
      {/* Split Architectural Background matching reference image */}
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-2 pointer-events-none">
        {/* Left: Rich Burnt-Orange / Amber Radial Atmosphere */}
        <div
          className="relative h-full w-full"
          style={{
            background:
              "radial-gradient(circle at 65% 45%, #FB923C 0%, #F97316 32%, #EA580C 68%, #C2410C 100%)",
          }}
        >
          {/* Subtle organic layered curves echoing the reference */}
          <div className="absolute -left-24 top-1/4 w-[420px] h-[420px] rounded-full bg-[#FB923C]/15 blur-3xl" />
          <div className="absolute left-1/3 bottom-0 w-[500px] h-[500px] rounded-full bg-[#EA580C]/20 blur-3xl" />
        </div>

        {/* Right: Crisp White Architectural Panel (desktop) */}
        <div className="hidden lg:block relative h-full w-full bg-[#EA580C]">
          <div className="absolute inset-y-4 right-4 left-0 rounded-[36px] bg-white shadow-[-24px_0_60px_rgba(154,52,18,0.22)]" />
        </div>
      </div>

      {/* Interactive 3D Canvas on the left/center */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-[60%] z-0">
        <HeroScene3D />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto min-h-screen px-5 sm:px-8 lg:px-12 pt-28 pb-12 lg:py-0 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4">
        {/* Left Column: Massive Condensed Headline + Intro + CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col justify-center lg:pt-12"
        >
          <span className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-[11px] font-semibold uppercase tracking-[0.2em] text-white mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            {portfolioData.personal.name} · {portfolioData.personal.role}
          </span>

          <h1 className="font-display text-[72px] sm:text-[96px] xl:text-[124px] leading-[0.88] tracking-tight text-white uppercase drop-shadow-sm">
            {portfolioData.personal.heroHeadline}
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-orange-50/95 font-medium leading-snug max-w-md">
            {portfolioData.personal.heroSublineOne}
            <br />
            {portfolioData.personal.heroSublineTwo}
          </p>

          {/* Two Primary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#111115] text-xs font-bold uppercase tracking-[0.14em] shadow-lg shadow-black/25 hover:bg-orange-50 hover:scale-[1.02] transition-all duration-200"
            >
              Explore My Work
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={portfolioData.personal.resumeSrc}
              download={portfolioData.personal.resumeDownloadName}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/15 backdrop-blur-md border border-white/40 text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-white/25 transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          {/* Bottom-left Quick Metrics Row (echoing avatar cluster in reference) */}
          <div className="mt-10 pt-4">
            <div className="flex items-center -space-x-2.5">
              {portfolioData.personal.quickMetrics.map((m, i) => (
                <div
                  key={m.label}
                  title={m.detail}
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-[11px] font-bold border-2 border-[#EA580C] shadow-md ${
                    i === portfolioData.personal.quickMetrics.length - 1
                      ? "bg-[#F97316] text-white"
                      : "bg-white text-[#111115]"
                  }`}
                >
                  {m.label}
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-orange-100/85 max-w-xs leading-relaxed">
              Python · SQL · Power BI · Tableau · Scikit-learn — turning raw
              datasets into business decisions.
            </p>
          </div>
        </motion.div>

        {/* Center Column: Original Living Portrait straddling the split */}
        <div className="lg:col-span-4 flex items-center justify-center lg:self-end lg:pb-10 z-20">
          <LivingPortrait />
        </div>

        {/* Right Column: White Architectural Panel Content */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3 flex flex-col justify-between lg:h-[74vh] lg:pl-4"
        >
          {/* Top-right Availability Block (matches reference "AVAILABLE FOR •") */}
          <div className="bg-white lg:bg-transparent rounded-2xl p-5 lg:p-0 text-[#111115] lg:mt-20">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#EA580C]">
              <span>{portfolioData.personal.availabilityLabel}</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold leading-tight text-[#111115]">
              {portfolioData.personal.availabilityStatus}
            </h2>
            <p className="mt-2 text-xs text-neutral-500">
              Based in {portfolioData.personal.location}
            </p>
          </div>

          {/* Bottom-right Highlight Card (matches reference quote card) */}
          <div className="mt-6 lg:mt-0 bg-[#FAFAFC] border border-neutral-200/80 rounded-2xl p-5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.12)] text-[#111115]">
            <Quote className="w-5 h-5 text-[#EA580C] mb-2.5" />
            <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
              {portfolioData.personal.highlightCard.quote}
            </p>
            <div className="mt-4 pt-3 border-t border-neutral-200/70 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#111115]">
                  {portfolioData.personal.highlightCard.caption}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                  {portfolioData.personal.highlightCard.subcaption}
                </p>
              </div>
              <img
                src={portfolioData.personal.photoSrc}
                alt={portfolioData.personal.name}
                className="w-9 h-9 rounded-full object-cover object-top ring-2 ring-[#EA580C]/40"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
