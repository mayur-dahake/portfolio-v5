import React from "react";
import { Link } from "react-router-dom";
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  Download,
  AtSign,
  ArrowUpRight
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { verifyResumeLink } from "@/lib/resume";
import AnimatedCounter from "./AnimatedCounter";

const STACK_LAYERS = [
  { layer: "Frontend", stack: "Angular, TypeScript, React, SCSS" },
  { layer: "Backend", stack: ".NET Core, C#, ASP.NET Web API" },
  { layer: "Data", stack: "SQL Server, Stored Procedures, PostgreSQL" },
  { layer: "Cloud", stack: "Azure App Services, Docker, CI/CD" }
];

export default function HeroSection({
  profile,
  experiences = [],
  projects = []
}) {
  const { toast } = useToast();

  if (!profile) return null;

  const fullName = profile.fullName || profile.name || "Mayur Dahake";
  const headline =
    profile.headline || "Full-Stack Software Engineer — .NET Core & Angular";
  const resumeUrl = profile.resumeUrl || "/resume.pdf";
  const years = profile.yearsExperience || 5;
  const rolesCount = experiences.length || 2;
  const featuredList = projects.filter((p) => p.featured).slice(0, 3);

  const socialLinks = [
    { icon: Github, url: profile.github, label: "GitHub" },
    { icon: Linkedin, url: profile.linkedin, label: "LinkedIn" },
    { icon: AtSign, url: profile.twitterUrl, label: "X" },
    {
      icon: Mail,
      url: profile.email ? `mailto:${profile.email}` : null,
      label: "Email"
    }
  ].filter((link) => link.url);

  return (
    <section
      className="min-h-screen flex items-center pt-24 pb-16 bg-[var(--surface-page)]"
      aria-label="Hero"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left column: Identity, positioning, actions */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[var(--brand-ink)] mb-4">
              {profile.location
                ? `${profile.location} · Enterprise web & cloud engineering`
                : "Enterprise web & cloud engineering"}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--text-primary)] mb-4">
              {fullName}
            </h1>

            <p className="text-lg sm:text-xl font-normal text-[var(--text-secondary)] leading-relaxed max-w-xl mb-8">
              {headline}. Building ERP platforms, RESTful backend services, and
              Angular interfaces built to hold up in production.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-12">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-page)]"
              >
                View work
                <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => verifyResumeLink(e, resumeUrl, toast)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-card)] hover:bg-[var(--surface-raised)] text-[var(--text-primary)] text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
              >
                <Download
                  className="w-4 h-4 text-[var(--text-secondary)]"
                  strokeWidth={1.5}
                />
                Resume
              </a>
            </div>

            {/* Bottom specification strip */}
            <div className="pt-8 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-10">
                <div>
                  <div className="text-3xl font-medium tabular-nums text-[var(--text-primary)]">
                    <AnimatedCounter target={years} />+
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">
                    Years experience
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-medium tabular-nums text-[var(--text-primary)]">
                    {rolesCount}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">
                    Enterprise roles
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-medium tabular-nums text-[var(--text-primary)]">
                    {projects.length}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">
                    Shipped projects
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target={link.label !== "Email" ? "_blank" : undefined}
                    rel={
                      link.label !== "Email" ? "noopener noreferrer" : undefined
                    }
                    aria-label={link.label}
                    title={link.label}
                    className="w-9 h-9 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--hairline-strong)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                  >
                    <link.icon className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Coded system specification card (architectural moment) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[var(--hairline)] flex items-center justify-between bg-[var(--surface-raised)]/50">
                <span className="text-xs font-mono text-[var(--text-secondary)]">
                  system.architecture
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--positive)]">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--positive)]"
                    aria-hidden="true"
                  />
                  Available
                </span>
              </div>

              <div className="p-5 space-y-5">
                <div className="space-y-2.5">
                  {STACK_LAYERS.map((row) => (
                    <div
                      key={row.layer}
                      className="flex items-baseline justify-between gap-4 py-1.5 border-b border-[var(--hairline)] last:border-b-0"
                    >
                      <span className="text-xs font-mono text-[var(--text-muted)] w-20 flex-shrink-0">
                        {row.layer}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-primary)] text-right">
                        {row.stack}
                      </span>
                    </div>
                  ))}
                </div>

                {featuredList.length > 0 && (
                  <div className="pt-4 border-t border-[var(--hairline)]">
                    <div className="text-xs font-mono text-[var(--text-muted)] mb-2.5">
                      Featured systems
                    </div>
                    <div className="space-y-2">
                      {featuredList.map((proj, idx) => (
                        <Link
                          key={proj.id}
                          to={`/projects/${proj.id}`}
                          className="flex items-center justify-between gap-3 px-3 py-2 rounded-md border border-[var(--hairline)] bg-[var(--surface-page)] hover:border-[var(--hairline-strong)] transition-colors duration-150 group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-xs font-medium text-[var(--text-primary)] truncate">
                              {proj.title}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors duration-150 flex-shrink-0">
                            {proj.techStack?.[0] || "System"}
                            <ArrowUpRight
                              className="w-3 h-3"
                              strokeWidth={1.5}
                            />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
