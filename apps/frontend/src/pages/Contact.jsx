import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Copy,
  Check,
  Sun,
  Moon,
  Phone,
  MapPin,
  Github,
  Linkedin,
  AtSign,
  ArrowUpRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { api } from "@/api/apiClient";
import { fallbackProfile } from "@/lib/fallbackData";
import { useTheme } from "@/hooks/useTheme";
import { LogoMark } from "@/components/portfolio/Logo";
import Footer from "@/components/portfolio/Footer";
import ContactForm from "@/components/portfolio/ContactForm";

export default function Contact() {
  const [darkMode, setDarkMode] = useTheme();
  const [copied, setCopied] = useState(false);

  const { data: apiProfile } = useQuery({
    queryKey: ["profile"],
    queryFn: () => api.get("/api/profile").catch(() => null),
    staleTime: 5 * 60 * 1000
  });

  const profile = apiProfile || fallbackProfile;
  const email = profile?.email || "mayurdahake13@gmail.com";

  useEffect(() => {
    const name = profile?.fullName || "Mayur Dahake";
    const headline = profile?.headline || "Full-Stack Software Engineer";
    document.title = `Contact — ${name} | ${headline}`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `Get in touch with ${name}, ${headline}. Open for engineering opportunities, technical consulting, and enterprise web solutions.`
      );
    }
  }, [profile]);

  const copyEmail = () => {
    navigator.clipboard.writeText(email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: Github, url: profile?.github, label: "GitHub" },
    { icon: Linkedin, url: profile?.linkedin, label: "LinkedIn" },
    { icon: AtSign, url: profile?.twitterUrl, label: "X" }
  ].filter((link) => link.url);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      {/* Top header */}
      <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-[var(--surface-page)]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <Link
            to={createPageUrl("Home")}
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded"
            aria-label="Back to portfolio home"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to portfolio
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={
                darkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              className="w-9 h-9 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--hairline-strong)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>

            <Link
              to={createPageUrl("Home")}
              aria-label={`${profile?.fullName || "Mayur Dahake"} Home`}
              className="hover:opacity-85 transition-opacity duration-150 flex items-center"
            >
              <LogoMark className="w-7 h-7" darkMode={darkMode} />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 md:px-12 py-16 md:py-20">
        <div className="mb-12 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
              005
            </span>
            <div className="w-8 h-px bg-[var(--hairline-strong)]" />
            <span className="text-xs font-mono text-[var(--text-secondary)]">
              Contact & inquiries
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] mb-3">
            Get in touch
          </h1>

          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Have a project in mind, looking for a full-stack engineer, or want
            to discuss enterprise architecture? Send a message or reach out
            directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)]">
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="w-2 h-2 rounded-full bg-[var(--positive)]"
                  aria-hidden="true"
                />
                <span className="text-xs font-mono text-[var(--positive)]">
                  Available for opportunities
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Specialized in .NET Core APIs, Angular, SQL Server &amp; Azure
                enterprise systems.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Direct email
                </span>
                <button
                  onClick={copyEmail}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--brand-ink)] hover:opacity-80 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded px-1"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[var(--positive)]"
                        strokeWidth={1.5}
                      />
                      <span className="text-[var(--positive)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${email}`}
                className="block text-base font-mono font-medium text-[var(--text-primary)] hover:text-[var(--brand-ink)] transition-colors duration-150 break-all"
              >
                {email}
              </a>
            </div>

            {profile?.phone && (
              <div className="p-5 rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] space-y-2">
                <span className="text-xs font-mono text-[var(--text-muted)] block">
                  Phone
                </span>
                <a
                  href={`tel:${profile.phone.replace(/[\s-]/g, "")}`}
                  className="inline-flex items-center gap-2 text-base font-mono font-medium text-[var(--text-primary)] hover:text-[var(--brand-ink)] transition-colors duration-150"
                >
                  <Phone
                    className="w-4 h-4 text-[var(--text-secondary)]"
                    strokeWidth={1.5}
                  />
                  {profile.phone}
                </a>
              </div>
            )}

            <div className="p-5 rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] space-y-2">
              <span className="text-xs font-mono text-[var(--text-muted)] block">
                Location
              </span>
              <p className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-2">
                <MapPin
                  className="w-4 h-4 text-[var(--text-secondary)]"
                  strokeWidth={1.5}
                />
                {profile?.location || "India"} · Remote / Worldwide
              </p>
            </div>

            {socialLinks.length > 0 && (
              <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)]">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-5 py-3.5 text-sm text-[var(--text-primary)] hover:bg-[var(--surface-raised)]/60 transition-colors duration-150"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon
                          className="w-4 h-4 text-[var(--text-secondary)]"
                          strokeWidth={1.5}
                        />
                        {item.label}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[var(--text-muted)]"
                        strokeWidth={1.5}
                      />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)]">
              <h2 className="text-lg font-medium text-[var(--text-primary)] mb-6">
                Send a message
              </h2>
              <ContactForm email={email} idPrefix="page-contact" />
            </div>
          </div>
        </div>
      </main>

      <Footer profile={profile} darkMode={darkMode} />
    </div>
  );
}
