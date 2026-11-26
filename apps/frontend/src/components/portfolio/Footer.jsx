import React from "react";
import { ArrowUp } from "lucide-react";
import { LogoMark } from "./Logo";

export default function Footer({ profile, darkMode }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-8 border-t border-[var(--hairline)] bg-[var(--surface-page)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <LogoMark className="w-5 h-5 flex-shrink-0" darkMode={darkMode} />
          <p className="text-xs font-mono text-[var(--text-muted)]">
            © {currentYear} {profile?.fullName || "Mayur Dahake"}
          </p>
        </div>

        <p className="text-xs font-mono text-[var(--text-muted)]">
          Built with React, TypeScript &amp; .NET Core
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top of page"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded px-1.5 py-1"
        >
          Back to top
          <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </footer>
  );
}
