import React, { useState } from "react";
import { format } from "date-fns";
import { Plus, Minus, Calendar } from "lucide-react";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  try {
    return format(new Date(dateStr), "MMM yyyy");
  } catch {
    return dateStr;
  }
};

const defaultBulletsByCompany = {
  Saviant: [
    "Designed and developed enterprise web application features across Angular frontend interfaces, C# / .NET backend services, and SQL Server databases.",
    "Built and maintained RESTful APIs in .NET Core, implementing structured endpoints for data exchange between enterprise client applications and backend systems.",
    "Authored and tuned SQL Server stored procedures, table schemas, and data queries for business workflows and operational reporting modules.",
    "Investigated and resolved production bugs, performance bottlenecks, and database query issues to ensure ongoing application stability.",
    "Collaborated with engineering teams to plan technical tasks, review code, and deploy application updates to Azure."
  ],
  Birlasoft: [
    "Developed core application modules and UI views using Angular, HTML, and SCSS for client enterprise systems.",
    "Implemented backend business logic and RESTful services using ASP.NET Web API, C#, and .NET framework.",
    "Created and maintained SQL Server relational schemas, stored procedures, and queries supporting enterprise data management.",
    "Diagnosed, debugged, and resolved defects across frontend components and backend API layers during testing and production releases.",
    "Collaborated with technical leads, designers, and QA engineers to deliver features aligned with client functional requirements."
  ]
};

function getExperienceBullets(exp) {
  if (exp.description && exp.description.includes("\n")) {
    return exp.description
      .split("\n")
      .map((line) => line.replace(/^- /, "").trim())
      .filter(Boolean);
  }
  if (
    defaultBulletsByCompany[exp.company] &&
    (!exp.description || exp.description.length > 140)
  ) {
    return defaultBulletsByCompany[exp.company];
  }
  return exp.description ? [exp.description] : [];
}

function TimelineItem({ exp, index, isExpanded, onToggle }) {
  const bullets = getExperienceBullets(exp);

  return (
    <div className="relative pl-8 md:pl-12">
      {/* Timeline marker */}
      <div className="absolute left-0 top-6 flex items-center justify-center">
        <div
          className={`w-3 h-3 rounded-full border-2 border-[var(--brand)] transition-colors duration-150 ${
            isExpanded || exp.isCurrent
              ? "bg-[var(--brand)]"
              : "bg-[var(--surface-page)]"
          }`}
        />
      </div>

      {/* Experience card */}
      <div
        className={`mb-4 rounded-xl border bg-[var(--surface-card)] transition-colors duration-150 ${
          isExpanded
            ? "border-[var(--hairline-strong)]"
            : "border-[var(--hairline)] hover:border-[var(--hairline-strong)]"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-label={`${isExpanded ? "Collapse" : "Expand"} details for ${exp.title || exp.role} at ${exp.company}`}
          className="w-full text-left flex items-start justify-between gap-4 p-5 md:p-6 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className="text-[var(--hairline-strong)]"
                aria-hidden="true"
              >
                /
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-[var(--text-muted)]">
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                {formatDate(exp.startDate)} —{" "}
                {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
              </span>
              {exp.isCurrent && (
                <span className="px-2 py-0.5 rounded text-xs font-mono bg-[var(--brand-soft)] text-[var(--brand-ink)]">
                  Current
                </span>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-medium text-[var(--text-primary)] leading-snug">
              {exp.title || exp.role || "Software Engineer"}
            </h3>

            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              {exp.company}
            </p>
          </div>

          <span
            aria-hidden="true"
            className={`w-8 h-8 rounded-md flex-shrink-0 flex items-center justify-center border mt-0.5 transition-colors duration-150 ${
              isExpanded
                ? "bg-[var(--brand-fill)] border-[var(--brand-fill)] text-white"
                : "border-[var(--hairline-strong)] text-[var(--text-secondary)]"
            }`}
          >
            {isExpanded ? (
              <Minus className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Plus className="w-4 h-4" strokeWidth={1.5} />
            )}
          </span>
        </button>

        {isExpanded && (
          <div className="px-5 md:px-6 pb-6 pt-5 border-t border-[var(--hairline)] space-y-5">
            {bullets.length > 0 && (
              <div>
                <p className="text-xs font-mono text-[var(--text-muted)] mb-3">
                  Responsibilities & contributions
                </p>
                <ul className="space-y-2.5">
                  {bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="text-sm text-[var(--text-secondary)] leading-relaxed flex items-start gap-2.5"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--brand)] flex-shrink-0 mt-2"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {exp.techStack && exp.techStack.length > 0 && (
              <div>
                <p className="text-xs font-mono text-[var(--text-muted)] mb-2.5">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--hairline)] bg-[var(--surface-page)] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExperienceSection({ experiences = [], profile }) {
  const sortedExperiences =
    experiences && experiences.length > 0
      ? [...experiences].sort((a, b) => {
          if (a.isCurrent) return -1;
          if (b.isCurrent) return 1;
          return new Date(b.startDate) - new Date(a.startDate);
        })
      : [];

  const [expandedId, setExpandedId] = useState(() => {
    const current = sortedExperiences.find((e) => e.isCurrent);
    return current ? current.id : sortedExperiences[0]?.id;
  });

  if (!experiences || experiences.length === 0) return null;

  const years = profile?.yearsExperience || 5;

  return (
    <section
      id="experience"
      className="py-20 md:py-24 bg-[var(--surface-page)] border-t border-[var(--hairline)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section marker */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
            002
          </span>
          <div className="w-8 h-px bg-[var(--hairline-strong)]" />
          <h2 className="text-xs font-mono text-[var(--text-secondary)]">
            Work history
          </h2>
        </div>

        <div className="mb-12 max-w-2xl">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Professional experience
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
            {years}+ years of software engineering across enterprise client
            solutions and cloud systems.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute left-[5px] top-6 bottom-6 w-px bg-[var(--hairline-strong)]"
          />

          <div>
            {sortedExperiences.map((exp, index) => (
              <TimelineItem
                key={exp.id}
                exp={exp}
                index={index}
                isExpanded={expandedId === exp.id}
                onToggle={() =>
                  setExpandedId(expandedId === exp.id ? null : exp.id)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
