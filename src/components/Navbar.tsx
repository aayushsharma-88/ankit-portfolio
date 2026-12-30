"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-orange-200/70 py-3.5 shadow-sm"
            : "bg-transparent py-5 lg:py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Monogram matching reference */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Ankit Sharma Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              className={`transition-transform duration-300 group-hover:rotate-12 ${
                scrolled ? "text-[#EA580C]" : "text-white"
              }`}
            >
              <circle
                cx="14"
                cy="16"
                r="7.5"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                d="M21.5 8.5C21.5 14.5 21.5 19.5 25 23.5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M21.5 19C23 15 24.5 12 26.5 9.5"
                stroke="#FB923C"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <span
              className={`font-serif text-xl sm:text-2xl tracking-tight transition-colors ${
                scrolled ? "text-[#111115]" : "text-white"
              }`}
            >
              {portfolioData.personal.brandName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                  scrolled
                    ? "text-neutral-700 hover:text-[#EA580C]"
                    : "text-neutral-800 hover:text-[#EA580C]"
                }`}
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                scrolled
                  ? "bg-[#FFF7ED] text-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                  : "bg-neutral-100 text-neutral-900 hover:bg-[#EA580C] hover:text-white"
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#EA580C] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Fullscreen / Slide-over Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#9A3412]/45 backdrop-blur-xl flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="w-full max-w-sm bg-white border-l border-orange-200 h-full p-8 flex flex-col justify-between text-[#111115]"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl text-[#111115]">
                  {portfolioData.personal.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-full bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center hover:bg-[#EA580C] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-5 my-auto">
                {navLinks.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline gap-4 text-2xl font-semibold text-neutral-800 hover:text-[#EA580C] transition-colors"
                  >
                    <span className="text-xs font-mono text-[#EA580C]">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </nav>

              <div className="pt-6 border-t border-white/10 space-y-3">
                <a
                  href={portfolioData.personal.resumeSrc}
                  download={portfolioData.personal.resumeDownloadName}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#F97316] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <p className="text-xs text-neutral-400 text-center">
                  {portfolioData.personal.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
