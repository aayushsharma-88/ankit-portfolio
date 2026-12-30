"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, BrainCircuit, LineChart, LayoutDashboard, Cpu } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import TiltCard3D from "./TiltCard3D";

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  "libraries-ml": BrainCircuit,
  "data-analysis": LineChart,
  "business-intelligence": LayoutDashboard,
  "cs-foundations": Cpu,
};

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const visibleCategories =
    activeFilter === "all"
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((c) => c.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 text-white overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #F97316 0%, #EA580C 35%, #9A3412 80%, #7C2D12 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-32 right-0 w-[480px] h-[480px] rounded-full bg-white/10 blur-[120px] pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-100 mb-3">
              02 · Technical Arsenal
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[0.95]">
              Skills & Technologies
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeFilter === "all"
                  ? "bg-white text-[#9A3412] shadow-lg"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              All
            </button>
            {portfolioData.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFilter === cat.id
                    ? "bg-white text-[#9A3412] shadow-lg"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {cat.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <TiltCard3D intensity={6}>
                  <div className="h-full p-6 sm:p-7 rounded-3xl bg-white text-[#111115] shadow-[0_24px_50px_-15px_rgba(0,0,0,0.28)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-2xl bg-[#FFF7ED] border border-orange-200 flex items-center justify-center text-[#EA580C]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-mono text-neutral-500">
                          {category.items.length} skills
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#111115]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-neutral-500 mt-1 mb-5">
                        {category.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-xl bg-[#FFF7ED] border border-orange-200/80 text-xs font-semibold text-[#9A3412] hover:bg-[#EA580C] hover:text-white hover:border-[#EA580C] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
