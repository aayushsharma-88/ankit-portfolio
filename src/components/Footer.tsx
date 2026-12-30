import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#EA580C] text-white py-8">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-orange-100">
        <p>
          © {new Date().getFullYear()} {portfolioData.personal.name}. All rights
          reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#home"
            className="hover:text-white transition-colors uppercase tracking-wider font-semibold"
          >
            Back to Top
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors uppercase tracking-wider font-semibold"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="hover:text-white transition-colors uppercase tracking-wider font-semibold"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
