import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Github,
  Lock,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from '../../data/projects';
import { ProjectPreview } from './ProjectPreviews';
import { ProjectModal } from './ProjectModal';
import { cn } from '../../utils/cn';

function statusBadgeClass(status: ProjectItem['status']) {
  switch (status) {
    case 'live':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70';
    case 'offline':
      return 'bg-accent-soft text-accent border-accent/20';
    case 'private':
      return 'bg-violet-tint text-violet-soft border-violet-soft/20';
    case 'unavailable':
      return 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70';
    default:
      return 'bg-canvas text-ink border-border';
  }
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter(
          (p) =>
            p.category === activeCategory ||
            (p.additionalCategories && p.additionalCategories.includes(activeCategory))
        );

  return (
    <section id="projects" className="relative border-t border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              03 — Featured Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Selected work across web, developer tools, and Android.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Verified repositories, live deployments, offline applications, and private creative builds — each clearly labeled by current status.
            </p>
          </div>
          <p className="font-mono text-xs text-subtle">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-[13px]',
                  active
                    ? 'text-canvas'
                    : 'border border-border bg-canvas/70 text-muted hover:border-ink/25 hover:text-ink'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWide =
                activeCategory === 'All Projects' && (idx === 0 || idx === 3);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'group flex flex-col overflow-hidden rounded-3xl border border-border bg-canvas/50 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-surface hover:shadow-card',
                    isWide && 'md:col-span-2 lg:grid lg:grid-cols-12'
                  )}
                >
                  {/* Visual Preview */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    aria-label={`Inspect ${project.title} details`}
                    className={cn(
                      'relative cursor-pointer overflow-hidden border-b border-border bg-canvas',
                      isWide ? 'h-64 lg:col-span-6 lg:h-full lg:border-b-0 lg:border-r' : 'h-56 sm:h-64'
                    )}
                  >
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                      <ProjectPreview type={project.previewType} />
                    </div>
                  </div>

                  {/* Content Body */}
                  <div
                    className={cn(
                      'flex flex-1 flex-col justify-between p-6 sm:p-7',
                      isWide && 'lg:col-span-6'
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent">
                          {project.index} / {project.category}
                        </span>
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold',
                            statusBadgeClass(project.status)
                          )}
                        >
                          {project.status === 'live' && (
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          )}
                          {project.status === 'private' && <Lock className="h-2.5 w-2.5" />}
                          {project.statusLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-ink sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-subtle">{project.subtitle}</p>

                      <p className="mt-3.5 text-sm leading-relaxed text-muted">
                        {project.description}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 6 && (
                          <span className="rounded-md border border-border bg-canvas px-2 py-1 font-mono text-[10px] text-subtle">
                            +{project.techStack.length - 6}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border/80 pt-5">
                      {project.liveUrl && project.status === 'live' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Website
                        </a>
                      )}

                      {project.apkUrl && (
                        <a
                          href={project.apkUrl}
                          download={project.apkUrl.startsWith('/') ? '' : undefined}
                          target={project.apkUrl.startsWith('/') ? undefined : '_blank'}
                          rel={project.apkUrl.startsWith('/') ? undefined : 'noopener noreferrer'}
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download APK
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Source Code
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
