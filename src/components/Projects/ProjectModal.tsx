import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Lock,
  X,
} from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { ProjectPreview } from './ProjectPreviews';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-elevated"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-border px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-accent">
                    PROJECT {project.index}
                  </span>
                  <span className="text-border">•</span>
                  <span className="text-xs font-medium text-muted">{project.category}</span>
                  <span className="rounded-full border border-border bg-canvas px-2.5 py-0.5 text-[10px] font-semibold text-ink">
                    {project.statusLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-ink"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-muted">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-canvas text-ink transition-colors hover:bg-border/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6">
              {/* Visual Preview */}
              <div className="h-60 overflow-hidden rounded-2xl border border-border sm:h-72">
                <ProjectPreview type={project.previewType} />
              </div>

              {/* Privacy or Unavailable Notice */}
              {project.privacyNote && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-canvas p-4 text-xs leading-relaxed text-muted">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <span>{project.privacyNote}</span>
                </div>
              )}

              {project.status === 'unavailable' && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    This deployment is currently marked as temporarily unavailable. The URL is preserved below for future restoration.
                  </span>
                </div>
              )}

              {/* Overview */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-subtle">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {project.longDescription}
                </p>
              </div>

              {/* Verified Features */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-subtle">
                  Key Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-canvas/60 p-3 text-xs leading-relaxed text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* APK Instructions */}
              {project.apkInstructions && (
                <div className="mt-6 rounded-2xl border border-accent/20 bg-accent-soft/50 p-4">
                  <h4 className="font-display text-sm font-bold text-ink">
                    Android APK Installation Instructions
                  </h4>
                  <ol className="mt-2.5 space-y-1.5 pl-4 text-xs leading-relaxed text-muted list-decimal">
                    {project.apkInstructions.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-subtle">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-canvas px-3 py-1 font-mono text-[11px] font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border bg-canvas/60 px-6 py-4">
              {project.apkUrl && (
                <a
                  href={project.apkUrl}
                  download={project.apkUrl.startsWith('/') ? '' : undefined}
                  target={project.apkUrl.startsWith('/') ? undefined : '_blank'}
                  rel={project.apkUrl.startsWith('/') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download APK
                </a>
              )}

              {project.liveUrl && project.status === 'live' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Visit Live Website
                </a>
              )}

              {project.liveUrl && project.status === 'unavailable' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-5 py-2.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Deployment URL (Offline)
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Source Code
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
