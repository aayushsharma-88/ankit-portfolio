"use client";

import { motion } from "framer-motion";
import { MapPin, BarChart3, Database, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import TiltCard3D from "./TiltCard3D";

const pillars = [
  {
    icon: Database,
    title: "Data Profiling & Cleaning",
    desc: "Validating raw datasets, resolving anomalies, and structuring reliable analytical pipelines.",
  },
  {
    icon: BarChart3,
    title: "BI & KPI Dashboards",
    desc: "Building interactive Power BI and Tableau dashboards that surface clear business drivers.",
  },
  {
    icon: Sparkles,
    title: "Statistical & ML Insights",
    desc: "Applying EDA and Scikit-learn regression models with R² interpretation for strategic planning.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-white text-[#111115] overflow-hidden"
    >
      {/* Subtle warm orange ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[480px] h-[480px] rounded-full bg-[#F97316]/12 blur-[120px] pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Label & Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EA580C] mb-3">
              01 · About Me
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#111115] leading-[0.95]">
              Turning Complexity Into Clarity
            </h2>

            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF7ED] border border-orange-200 text-xs font-medium text-[#9A3412]">
              <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
              {portfolioData.personal.location}
            </div>
          </motion.div>

          {/* Right Summary + 3D Pillar Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
              {portfolioData.personal.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <TiltCard3D key={pillar.title} intensity={5}>
                    <div className="h-full p-5 rounded-2xl bg-gradient-to-b from-[#FFF7ED] to-white border border-orange-200/80 hover:border-[#EA580C] shadow-sm hover:shadow-md transition-all">
                      <div className="w-10 h-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center mb-4 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-[#111115] mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </TiltCard3D>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
