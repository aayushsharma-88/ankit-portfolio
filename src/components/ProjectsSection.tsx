"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers, X, CheckCircle2 } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import TiltCard3D from "./TiltCard3D";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[#FAFAFC] text-[#111115] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full bg-[#F97316]/12 blur-[140px] pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EA580C] mb-3">
              03 · Featured Work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#111115] leading-[0.95]">
              Selected Analytics Projects
            </h2>
          </div>
          <p className="text-sm text-neutral-600 max-w-md">
            End-to-end exploratory analysis, BI dashboarding, and predictive
            modeling built on real-world datasets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <TiltCard3D intensity={7}>
                <article
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer h-full rounded-3xl bg-white border border-orange-200/70 hover:border-[#EA580C] p-7 flex flex-col justify-between transition-all duration-300 shadow-[0_20px_50px_-20px_rgba(234,88,12,0.18)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7ED] border border-orange-200 text-[11px] font-bold text-[#EA580C]">
                        <Layers className="w-3 h-3" />
                        {project.datasetScale}
                      </span>
                      <span className="text-xs font-mono text-neutral-400">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500 mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#111115] group-hover:text-[#EA580C] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-neutral-200/80">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-[#FFF7ED] text-[11px] font-semibold text-[#9A3412]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#111115] group-hover:text-[#EA580C] transition-colors">
                      <span>Inspect Case Study</span>
                      <span className="w-8 h-8 rounded-full bg-[#FFF7ED] group-hover:bg-[#EA580C] text-[#EA580C] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-white border border-orange-200 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto text-[#111115]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFF7ED] border border-orange-200 text-[11px] font-bold text-[#EA580C] mb-3">
                    {selectedProject.datasetScale} · {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#111115] leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-[#EA580C] text-[#111115] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#EA580C] mb-3">
                  Key Analytical Contributions
                </h4>
                <ul className="space-y-3">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-neutral-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-neutral-200">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-xl bg-[#FFF7ED] border border-orange-200 text-xs font-semibold text-[#9A3412]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
