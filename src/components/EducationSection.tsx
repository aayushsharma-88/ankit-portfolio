"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 text-white overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #7C2D12 0%, #9A3412 35%, #EA580C 80%, #F97316 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-100 mb-3">
            04 · Credentials
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[0.95]">
            Education & Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-orange-100 mb-4">
              <GraduationCap className="w-5 h-5 text-white" />
              <span>Academic Background</span>
            </div>

            <div className="relative pl-6 border-l-2 border-white/40 space-y-8">
              {portfolioData.education.map((edu) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5 }}
                  className="relative p-6 sm:p-7 rounded-3xl bg-white text-[#111115] shadow-[0_24px_50px_-15px_rgba(0,0,0,0.28)]"
                >
                  <span className="absolute -left-[33px] top-8 w-4 h-4 rounded-full bg-white ring-4 ring-[#9A3412]" />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7ED] border border-orange-200 text-[#EA580C] text-xs font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
                      <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                      {edu.location}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#111115]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-[#EA580C] mt-1">
                    {edu.institution}
                  </p>

                  <div className="mt-5 pt-5 border-t border-neutral-200">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500 mb-3">
                      Core Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1.5 rounded-xl bg-[#FFF7ED] border border-orange-200/80 text-xs font-medium text-[#9A3412]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Verified Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-orange-100 mb-4">
              <Award className="w-5 h-5 text-white" />
              <span>Verified Certifications</span>
            </div>

            <div className="space-y-4">
              {portfolioData.certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="p-6 rounded-3xl bg-white text-[#111115] shadow-[0_20px_45px_-15px_rgba(0,0,0,0.24)] hover:scale-[1.01] transition-transform"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EA580C]">
                        {cert.issuer}
                      </p>
                      <h3 className="text-lg font-bold text-[#111115] mt-1">
                        {cert.title}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FFF7ED] border border-orange-200 text-xs font-mono font-semibold text-[#9A3412] shrink-0">
                      {cert.period}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
