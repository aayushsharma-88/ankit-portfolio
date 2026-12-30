"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${mailSubject}&body=${mailBody}`;

    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-white text-[#111115] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-0 w-[520px] h-[520px] rounded-full bg-[#F97316]/12 blur-[140px] pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EA580C]">
              05 · Get In Touch
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#111115] leading-[0.95]">
              Let&apos;s Turn Data Into Decisions
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md">
              Open to Data Analyst roles, Business Intelligence projects, and
              analytical collaborations.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFF7ED] border border-orange-200/80 hover:border-[#EA580C] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-[#111115] group-hover:text-[#EA580C] transition-colors">
                    {portfolioData.personal.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFF7ED] border border-orange-200/80 hover:border-[#EA580C] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-[#111115] group-hover:text-[#EA580C] transition-colors">
                    {portfolioData.personal.phone}
                  </p>
                </div>
              </a>

              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFF7ED] border border-orange-200/80 hover:border-[#EA580C] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                    LinkedIn
                  </p>
                  <p className="text-sm font-semibold text-[#111115] group-hover:text-[#EA580C] transition-colors">
                    linkedin.com/in/ankit-sharma-6934b7397
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFF7ED] border border-orange-200/80">
                <div className="w-10 h-10 rounded-xl bg-[#EA580C] text-white flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#111115]">
                    {portfolioData.personal.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={portfolioData.personal.resumeSrc}
                download={portfolioData.personal.resumeDownloadName}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#111115] text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#EA580C] transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Full Resume
              </a>
            </div>
          </motion.div>

          {/* Right: Validated Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-3xl bg-[#FAFAFC] border border-orange-200/80 shadow-[0_24px_60px_-20px_rgba(234,88,12,0.16)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#111115] placeholder:text-neutral-400 focus:outline-none focus:border-[#EA580C] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#111115] placeholder:text-neutral-400 focus:outline-none focus:border-[#EA580C] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Data Analyst Opportunity / Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#111115] placeholder:text-neutral-400 focus:outline-none focus:border-[#EA580C] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or analytics challenge..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#111115] placeholder:text-neutral-400 focus:outline-none focus:border-[#EA580C] transition-colors resize-none"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {submitted && (
                <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Opening your email client to send the message to{" "}
                    {portfolioData.personal.email}.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#9A3412] text-white text-xs font-bold uppercase tracking-[0.14em] shadow-lg shadow-[#EA580C]/25 transition-all"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
