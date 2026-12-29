import { motion } from 'framer-motion';
import { JOURNEY_STEPS } from '../../data/journey';

export function Journey() {
  return (
    <section id="journey" className="relative border-t border-border bg-canvas py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
            05 — Progression
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            My Development Journey
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            A steady, self-driven learning progression focused on building real software and strengthening engineering fundamentals.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-accent">{step.phase}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-border transition-colors group-hover:bg-accent" />
                </div>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{step.summary}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-canvas px-2 py-0.5 font-mono text-[10px] font-medium text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
