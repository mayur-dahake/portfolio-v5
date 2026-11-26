import React, { useState, useMemo } from "react";
import { Github, ArrowUpRight, ChevronDown } from "lucide-react";
import ProjectModal from "./ProjectModal";
import speedonixImg from "../../assets/projects/speedonix.png";

const PAGE_SIZE = 4;

/**
 * Renders a realistic product preview inside each featured project frame
 * instead of decorative gradients or dot-grid filler.
 */
function ProjectPreview({ project }) {
  const titleLower = project.title?.toLowerCase() || "";

  if (titleLower === "speedonix") {
    return (
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[var(--hairline)] flex items-center justify-between bg-[var(--surface-raised)]/50">
          <span className="text-xs font-mono text-[var(--text-muted)]">
            speedonix.app
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            Angular
          </span>
        </div>
        <img
          src={speedonixImg}
          alt={`${project.title} application interface`}
          className="w-full aspect-[16/10] object-cover block"
        />
      </div>
    );
  }

  if (titleLower.includes("erp") || titleLower.includes("e-commerce")) {
    const modules = [
      {
        module: "Inventory tracking",
        layer: "SQL Server stored procs",
        tag: "Data"
      },
      { module: "Order processing", layer: ".NET REST endpoints", tag: "API" },
      {
        module: "Operational reporting",
        layer: "Angular data tables",
        tag: "UI"
      }
    ];
    return (
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--hairline)] flex items-center justify-between bg-[var(--surface-raised)]/50">
          <span className="text-xs font-mono text-[var(--text-secondary)]">
            erp / operations-dashboard
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            .NET · Angular · SQL Server
          </span>
        </div>
        <div className="p-5 space-y-3">
          <div className="rounded-lg border border-[var(--hairline)] divide-y divide-[var(--hairline)]">
            {modules.map((row) => (
              <div
                key={row.module}
                className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <span className="font-medium text-[var(--text-primary)]">
                  {row.module}
                </span>
                <span className="font-mono text-[var(--text-muted)] truncate">
                  {row.layer}
                </span>
                <span className="font-mono text-[var(--brand-ink)] flex-shrink-0">
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Centralized administrative workflow spanning Angular views, .NET
            business logic, and SQL Server transactions.
          </p>
        </div>
      </div>
    );
  }

  if (titleLower.includes("mdevhub") || titleLower.includes("ui library")) {
    const specs = [
      {
        area: "Components",
        detail: "Modular, themeable Angular UI primitives"
      },
      { area: "Styling", detail: "Structured SCSS tokens & layout mixins" },
      { area: "Contracts", detail: "Standardized @Input / @Output APIs" }
    ];
    return (
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--hairline)] flex items-center justify-between bg-[var(--surface-raised)]/50">
          <span className="text-xs font-mono text-[var(--text-secondary)]">
            mdevhub / angular-library
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            Open source
          </span>
        </div>
        <div className="p-5 space-y-3">
          <div className="rounded-lg border border-[var(--hairline)] divide-y divide-[var(--hairline)]">
            {specs.map((spec) => (
              <div
                key={spec.area}
                className="px-3.5 py-2.5 flex items-center justify-between gap-4 text-xs"
              >
                <span className="font-mono text-[var(--brand-ink)] w-24 flex-shrink-0">
                  {spec.area}
                </span>
                <span className="text-[var(--text-primary)] text-right">
                  {spec.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (titleLower.includes("api") || titleLower.includes("fitness")) {
    const endpoints = [
      { method: "GET", path: "/api/workouts", detail: "List workout sessions" },
      { method: "POST", path: "/api/workouts", detail: "Log workout session" },
      {
        method: "GET",
        path: "/api/exercises",
        detail: "Query exercise catalog"
      },
      { method: "PUT", path: "/api/routines/{id}", detail: "Update routine" }
    ];
    return (
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--hairline)] flex items-center justify-between bg-[var(--surface-raised)]/50">
          <span className="text-xs font-mono text-[var(--text-secondary)]">
            swagger / openapi
          </span>
          <span className="text-xs font-mono text-[var(--positive)]">
            .NET Core
          </span>
        </div>
        <div className="p-5">
          <div className="rounded-lg border border-[var(--hairline)] divide-y divide-[var(--hairline)]">
            {endpoints.map((ep) => (
              <div
                key={`${ep.method}-${ep.path}`}
                className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs font-mono"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-12 text-[var(--brand-ink)] flex-shrink-0">
                    {ep.method}
                  </span>
                  <span className="text-[var(--text-primary)] truncate">
                    {ep.path}
                  </span>
                </div>
                <span className="text-[var(--text-muted)] font-sans flex-shrink-0 hidden sm:inline">
                  {ep.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-6 space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
        <span>Architecture summary</span>
        <span>{project.tags?.[0] || "System"}</span>
      </div>
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {project.description}
      </p>
      {project.techStack?.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--hairline)] bg-[var(--surface-page)] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection({ projects, authorName }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const { featuredProjects, otherProjects, allTags } = useMemo(() => {
    if (!projects)
      return { featuredProjects: [], otherProjects: [], allTags: [] };
    const featured = projects.filter((p) => p.featured);
    const other = projects.filter((p) => !p.featured);
    const tags = ["All", ...new Set(projects.flatMap((p) => p.tags || []))];
    return { featuredProjects: featured, otherProjects: other, allTags: tags };
  }, [projects]);

  const filteredOtherProjects = useMemo(() => {
    if (activeFilter === "All") return otherProjects;
    return otherProjects.filter((p) => p.tags?.includes(activeFilter));
  }, [otherProjects, activeFilter]);

  const visibleProjects = filteredOtherProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredOtherProjects.length;

  if (!projects || projects.length === 0) return null;

  return (
    <>
      <section
        id="projects"
        className="py-20 md:py-24 bg-[var(--surface-page)] border-t border-[var(--hairline)]"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Section marker */}
          <div className="flex items-center gap-3 mb-10">
            <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
              003
            </span>
            <div className="w-8 h-px bg-[var(--hairline-strong)]" />
            <h2 className="text-xs font-mono text-[var(--text-secondary)]">
              Selected work
            </h2>
          </div>

          {/* Featured Projects */}
          {featuredProjects.length > 0 && (
            <div className="mb-20">
              <div className="mb-12 max-w-2xl">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Featured case studies
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
                  Enterprise dashboards, reusable UI libraries, and backend
                  APIs.
                </p>
              </div>

              <div className="space-y-16">
                {featuredProjects.map((project, index) => (
                  <article
                    key={project.id}
                    className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div
                      className={`lg:col-span-7 ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Open case study for ${project.title}`}
                        className="w-full text-left block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                      >
                        <ProjectPreview project={project} />
                      </button>
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        index % 2 === 1 ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-3">
                        <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {project.tags?.[0] && (
                          <span className="text-xs font-mono text-[var(--text-muted)]">
                            · {project.tags[0]}
                          </span>
                        )}
                      </div>

                      <h4 className="text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[var(--text-primary)] mb-3">
                        {project.title}
                      </h4>

                      <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-5">
                        {project.description}
                      </p>

                      {project.techStack?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--hairline)] bg-[var(--surface-card)] text-[var(--text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-card)] hover:border-[var(--brand)] text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                        >
                          Read case study
                          <ArrowUpRight
                            className="w-4 h-4 text-[var(--text-secondary)]"
                            strokeWidth={1.5}
                          />
                        </button>

                        {project.liveUrl && project.liveUrl !== "#" && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                          >
                            Live
                            <ArrowUpRight
                              className="w-4 h-4"
                              strokeWidth={1.5}
                            />
                          </a>
                        )}

                        {project.repoUrl && project.repoUrl !== "#" && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                          >
                            <Github className="w-4 h-4" strokeWidth={1.5} />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <div className="pt-12 border-t border-[var(--hairline)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-lg font-medium text-[var(--text-primary)]">
                    Additional projects
                  </h3>
                  <p className="text-xs font-mono tabular-nums text-[var(--text-muted)] mt-0.5">
                    Showing {visibleProjects.length} of{" "}
                    {filteredOtherProjects.length}
                    {activeFilter !== "All" ? ` in ${activeFilter}` : ""}
                  </p>
                </div>

                {allTags.length > 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    {allTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          setActiveFilter(tag);
                          setVisibleCount(PAGE_SIZE);
                        }}
                        className={`h-8 px-3 rounded-md text-xs font-mono border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                          activeFilter === tag
                            ? "border-[var(--brand-fill)] bg-[var(--brand-fill)] text-white"
                            : "border-[var(--hairline)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {filteredOtherProjects.length === 0 ? (
                <div className="py-12 text-center rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] text-sm text-[var(--text-muted)]">
                  No projects match &ldquo;{activeFilter}&rdquo;.
                </div>
              ) : (
                <>
                  <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)] overflow-hidden">
                    {visibleProjects.map((project) => (
                      <div
                        key={project.id}
                        className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[var(--surface-raised)]/40 transition-colors duration-150"
                      >
                        <div className="flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded"
                          >
                            <h4 className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--brand-ink)] transition-colors duration-150">
                              {project.title}
                            </h4>
                          </button>
                          <p className="text-sm text-[var(--text-secondary)] mt-1">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 md:max-w-xs">
                          {project.techStack?.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded text-xs font-mono border border-[var(--hairline)] bg-[var(--surface-page)] text-[var(--text-muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="h-8 px-3 rounded-md border border-[var(--hairline-strong)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors duration-150"
                          >
                            Details
                          </button>
                          {project.liveUrl && project.liveUrl !== "#" && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} live`}
                              title="View live"
                              className="w-8 h-8 rounded-md flex items-center justify-center border border-[var(--hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--hairline-strong)] transition-colors duration-150"
                            >
                              <ArrowUpRight
                                className="w-4 h-4"
                                strokeWidth={1.5}
                              />
                            </a>
                          )}
                          {project.repoUrl && project.repoUrl !== "#" && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source code`}
                              title="View code"
                              className="w-8 h-8 rounded-md flex items-center justify-center border border-[var(--hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--hairline-strong)] transition-colors duration-150"
                            >
                              <Github className="w-4 h-4" strokeWidth={1.5} />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {hasMore && (
                    <div className="flex justify-center pt-8">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="inline-flex items-center gap-2 h-10 px-5 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-card)] hover:bg-[var(--surface-raised)] text-sm font-medium text-[var(--text-primary)] transition-colors duration-150"
                      >
                        <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
                        Load more ({filteredOtherProjects.length -
                          visibleCount}{" "}
                        remaining)
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        authorName={authorName}
      />
    </>
  );
}
