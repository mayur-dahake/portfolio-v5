import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { verifyResumeLink } from "@/lib/resume";
import Logo from "./Logo";

const navItems = [
  { label: "About", href: "#about", num: "001" },
  { label: "Experience", href: "#experience", num: "002" },
  { label: "Work", href: "#projects", num: "003" },
  { label: "Skills", href: "#skills", num: "004" },
  { label: "Contact", href: "#contact", num: "005" }
];

export default function Navigation({ darkMode, setDarkMode, profile }) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const resumeUrl = profile?.resumeUrl || "/resume.pdf";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = navItems.map((i) => i.href.replace("#", ""));
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const scrollToSection = (href) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        aria-label="Primary"
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-150 ${
          scrolled
            ? "bg-[var(--surface-page)]/90 backdrop-blur-md border-b border-[var(--hairline)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <a
            href="#"
            aria-label="Mayur Dahake - Back to top"
            className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            <Logo darkMode={darkMode} showText={true} />
          </a>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  aria-label={`Navigate to ${item.label} section`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-1 text-sm font-normal transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded ${
                    isActive
                      ? "text-[var(--text-primary)] font-medium"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)] mr-1.5">
                    {item.num}
                  </span>
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--brand)]"
                    />
                  )}
                </button>
              );
            })}

            <div className="h-4 w-px bg-[var(--hairline)]" aria-hidden="true" />

            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label={
                darkMode ? "Switch to light theme" : "Switch to dark theme"
              }
              className="w-9 h-9 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>

            <a
              href={resumeUrl}
              onClick={(e) => verifyResumeLink(e, resumeUrl, toast)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download or view resume PDF"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md text-sm font-medium border border-[var(--hairline-strong)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <FileText
                className="w-4 h-4 text-[var(--text-secondary)]"
                strokeWidth={1.5}
              />
              Resume
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label={
                darkMode ? "Switch to light theme" : "Switch to dark theme"
              }
              className="w-9 h-9 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="w-9 h-9 rounded-md flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile navigation overlay */}
      {isOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[100] bg-[var(--surface-page)] flex flex-col"
        >
          <div className="px-6 h-16 flex items-center justify-between border-b border-[var(--hairline)]">
            <Logo darkMode={darkMode} showText={true} />
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="w-9 h-9 rounded-md flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="py-3 text-left flex items-baseline gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded-md"
              >
                <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
                  {item.num}
                </span>
                <span className="text-2xl font-medium text-[var(--text-primary)] group-hover:text-[var(--brand-ink)] transition-colors duration-150">
                  {item.label}
                </span>
              </button>
            ))}

            <div className="pt-6 mt-4 border-t border-[var(--hairline)]">
              <a
                href={resumeUrl}
                onClick={(e) => {
                  setIsOpen(false);
                  verifyResumeLink(e, resumeUrl, toast);
                }}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download resume PDF"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-md text-sm font-medium border border-[var(--hairline-strong)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors duration-150"
              >
                <FileText
                  className="w-4 h-4 text-[var(--text-secondary)]"
                  strokeWidth={1.5}
                />
                Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
