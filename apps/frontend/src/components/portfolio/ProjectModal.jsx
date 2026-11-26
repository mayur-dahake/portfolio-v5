import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectSchema } from "./SEOHead";
import CaseStudyContent from "./CaseStudyContent";

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function ProjectModal({ project, isOpen, onClose, authorName }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const hasLinks = Boolean(
    (project.liveUrl && project.liveUrl !== "#") ||
    (project.repoUrl && project.repoUrl !== "#")
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <ProjectSchema project={project} authorName={authorName} />

          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onClick={onClose}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="pointer-events-auto w-full max-w-3xl max-h-[88vh] rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-card)] text-[var(--text-primary)] overflow-hidden flex flex-col shadow-xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              {/* Header bar */}
              <div className="px-6 py-4 border-b border-[var(--hairline)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  {project.featured && (
                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-[var(--brand-soft)] text-[var(--brand-ink)]">
                      Featured case study
                    </span>
                  )}
                  {project.tags?.[0] && (
                    <span className="text-xs font-mono text-[var(--text-muted)] truncate">
                      {project.tags[0]}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    to={`/projects/${project.id}`}
                    onClick={onClose}
                    className="hidden sm:inline-flex items-center gap-1 h-8 px-3 rounded-md text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
                  >
                    Open page
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="w-8 h-8 rounded-md flex items-center justify-center border border-[var(--hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--hairline-strong)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Scrollable content body */}
              <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-6">
                <div>
                  <h2
                    id="modal-project-title"
                    className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] mb-2.5"
                  >
                    {project.title}
                  </h2>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {project.techStack?.length > 0 && (
                  <div className="pt-5 border-t border-[var(--hairline)]">
                    <h3 className="text-xs font-mono text-[var(--text-muted)] mb-2.5">
                      Technologies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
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

                <CaseStudyContent longDescription={project.longDescription} />

                {hasLinks && (
                  <div className="pt-6 border-t border-[var(--hairline)] flex flex-wrap gap-3">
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
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-page)] hover:bg-[var(--surface-raised)] text-sm font-medium text-[var(--text-primary)] transition-colors duration-150"
                      >
                        <Github className="w-4 h-4" strokeWidth={1.5} />
                        View repository
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
