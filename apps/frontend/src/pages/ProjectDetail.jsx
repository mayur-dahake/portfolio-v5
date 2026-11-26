import React from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink, Github, Sun, Moon } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/api/apiClient";
import { createPageUrl } from "@/utils";
import { fallbackProjects, fallbackProfile } from "@/lib/fallbackData";
import { useTheme } from "@/hooks/useTheme";
import { LogoMark } from "@/components/portfolio/Logo";
import SEOHead, { ProjectSchema } from "@/components/portfolio/SEOHead";
import CaseStudyContent from "@/components/portfolio/CaseStudyContent";
import Footer from "@/components/portfolio/Footer";

export default function ProjectDetail() {
  const { id } = useParams();
  const [darkMode, setDarkMode] = useTheme();

  const { data: apiProject, isLoading } = useQuery({
    queryKey: ["project", id],
    queryFn: () => api.get(`/api/projects/${id}`).catch(() => null),
    enabled: Boolean(id)
  });

  const { data: apiProfile } = useQuery({
    queryKey: ["profile"],
    queryFn: () => api.get("/api/profile").catch(() => null),
    staleTime: 5 * 60 * 1000
  });

  const profile = apiProfile || fallbackProfile;
  const project =
    apiProject || fallbackProjects.find((p) => p.id === id || p.title === id);

  if (isLoading && !project) {
    return (
      <div className="min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)]">
        <div className="h-16 border-b border-[var(--hairline)]" />
        <div className="max-w-4xl mx-auto px-6 md:px-12 pt-16 space-y-6">
          <div className="h-6 w-36 rounded-md bg-[var(--surface-raised)]" />
          <div className="h-12 w-3/4 rounded-md bg-[var(--surface-raised)]" />
          <div className="h-24 w-full rounded-xl bg-[var(--surface-raised)]" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)] flex flex-col items-center justify-center gap-4 px-6">
        <p className="font-mono text-sm text-[var(--text-muted)]">
          Project not found
        </p>
        <Link
          to={createPageUrl("Home")}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-card)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors duration-150"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back to portfolio
        </Link>
      </div>
    );
  }

  const hasLinks = Boolean(
    (project.liveUrl && project.liveUrl !== "#") ||
    (project.repoUrl && project.repoUrl !== "#")
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <SEOHead profile={profile} project={project} />
      <ProjectSchema project={project} authorName={profile?.fullName} />

      <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-[var(--surface-page)]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <Link
            to={createPageUrl("Home")}
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to portfolio
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={
                darkMode ? "Switch to light theme" : "Switch to dark theme"
              }
              className="w-9 h-9 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--hairline-strong)] transition-colors duration-150"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>
            <Link
              to={createPageUrl("Home")}
              aria-label="Mayur Dahake Home"
              className="hover:opacity-85 transition-opacity duration-150"
            >
              <LogoMark className="w-7 h-7" darkMode={darkMode} />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 md:px-12 pt-16 pb-24">
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {project.featured && (
            <span className="px-2.5 py-1 rounded text-xs font-mono bg-[var(--brand-soft)] text-[var(--brand-ink)]">
              Featured case study
            </span>
          )}
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] text-[var(--text-secondary)] text-xs font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] leading-tight text-[var(--text-primary)] mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mb-8 leading-relaxed">
          {project.description}
        </p>

        {hasLinks && (
          <div className="flex flex-wrap gap-3 mb-10">
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150"
              >
                <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                Live demo
              </a>
            )}
            {project.repoUrl && project.repoUrl !== "#" && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-card)] hover:bg-[var(--surface-raised)] text-[var(--text-primary)] text-sm font-medium transition-colors duration-150"
              >
                <Github className="w-4 h-4" strokeWidth={1.5} />
                Source repository
              </a>
            )}
          </div>
        )}

        {project.techStack?.length > 0 && (
          <div className="pt-6 pb-8 border-t border-[var(--hairline)]">
            <p className="text-xs font-mono text-[var(--text-muted)] mb-3">
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] text-[var(--text-secondary)] text-xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <CaseStudyContent longDescription={project.longDescription} />
      </main>

      <Footer profile={profile} darkMode={darkMode} />
    </div>
  );
}
