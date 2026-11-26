import React from "react";
import { MapPin, ArrowUpRight, Mail, Globe, Briefcase } from "lucide-react";

const deliveryFocus = [
  {
    code: "01",
    title: "Layered service boundaries",
    desc: "Clean separation across Angular UI state, ASP.NET Web API contracts, and SQL Server repositories."
  },
  {
    code: "02",
    title: "Database query discipline",
    desc: "Normalized relational schemas, stored procedures, and index-aware queries for operational workloads."
  },
  {
    code: "03",
    title: "Predictable API contracts",
    desc: "Role-based authorization, strict input validation, and structured error handling across endpoints."
  },
  {
    code: "04",
    title: "Production maintainability",
    desc: "Root-cause debugging, async reliability, and incremental Azure deployments without regressions."
  }
];

export default function AboutSection({ profile }) {
  if (!profile) return null;

  const metadataRows = [
    profile.location && {
      icon: MapPin,
      label: "Location",
      value: profile.location
    },
    profile.yearsExperience && {
      icon: Briefcase,
      label: "Experience",
      value: `${profile.yearsExperience}+ years`
    },
    profile.email && {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`
    },
    profile.website && {
      icon: Globe,
      label: "Website",
      value: profile.website,
      href: profile.website,
      external: true
    }
  ].filter(Boolean);

  return (
    <section
      id="about"
      className="py-20 md:py-24 bg-[var(--surface-page)] border-t border-[var(--hairline)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section marker */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
            001
          </span>
          <div className="w-8 h-px bg-[var(--hairline-strong)]" />
          <h2 className="text-xs font-mono text-[var(--text-secondary)]">
            About & approach
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.015em] leading-snug text-[var(--text-primary)]">
              Engineering enterprise software for stability, clear structure,
              and long-term maintainability.
            </h3>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {profile.bio ||
                "Full-Stack Software Engineer with 5+ years of experience engineering enterprise web applications, ERP platforms, and cloud backend services at Saviant and Birlasoft. Specialized in .NET Core APIs, Angular frontend development, and SQL Server databases."}
            </p>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              My work spans full-lifecycle software delivery across Saviant and
              Birlasoft — from relational schemas and stored procedures in SQL
              Server to ASP.NET Web APIs and responsive Angular interfaces.
            </p>
          </div>

          {/* Specification list */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)]">
              {metadataRows.map((row) => {
                const Icon = row.icon;
                const content = (
                  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <div className="flex items-center gap-2.5 text-[var(--text-muted)]">
                      <Icon
                        className="w-4 h-4 flex-shrink-0"
                        strokeWidth={1.5}
                      />
                      <span className="text-xs font-mono">{row.label}</span>
                    </div>
                    <span className="text-sm font-mono text-[var(--text-primary)] flex items-center gap-1.5 truncate">
                      <span className="truncate">{row.value}</span>
                      {row.href && (
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0"
                          strokeWidth={1.5}
                        />
                      )}
                    </span>
                  </div>
                );

                if (row.href) {
                  return (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noopener noreferrer" : undefined}
                      className="block hover:bg-[var(--surface-raised)]/60 transition-colors duration-150"
                    >
                      {content}
                    </a>
                  );
                }

                return <div key={row.label}>{content}</div>;
              })}
            </div>
          </div>
        </div>

        {/* Engineering principles table */}
        <div className="mt-16 pt-12 border-t border-[var(--hairline)]">
          <p className="text-xs font-mono text-[var(--text-muted)] mb-6">
            How systems are built
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {deliveryFocus.map((item) => (
              <div
                key={item.code}
                className="p-5 rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] flex flex-col justify-between gap-3"
              >
                <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
                  {item.code}
                </span>
                <div>
                  <h4 className="text-sm font-medium text-[var(--text-primary)] mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
