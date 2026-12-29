import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/education';

export function Education() {
  return (
    <section id="education" className="relative border-t border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              04 — Education
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Academic foundation in computer applications.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Verified educational background sourced directly from my resume.
            </p>
          </motion.div>

          <div className="relative lg:col-span-8">
            {/* Vertical Timeline Line */}
            <div className="absolute left-5 top-2 bottom-2 hidden w-px bg-border sm:block" />

            <div className="space-y-6">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative flex flex-col gap-4 rounded-2xl border border-border bg-canvas/60 p-6 transition-all duration-200 hover:border-accent/35 hover:bg-surface hover:shadow-card sm:ml-14"
                >
                  {/* Timeline Node */}
                  <span className="hidden h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-accent shadow-sm sm:absolute sm:-left-14 sm:top-6 sm:flex">
                    <GraduationCap className="h-4 w-4" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                          {item.boardOrUniversity}
                        </span>
                        {item.current && (
                          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">
                            In Progress
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-xl font-bold text-ink">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-muted">{item.institution}</p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end">
                      <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-ink">
                        {item.period}
                      </span>
                      <span className="mt-2 font-mono text-xs text-subtle">
                        {item.scoreLabel}:{' '}
                        <strong className="font-semibold text-ink">{item.scoreValue}</strong>
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
