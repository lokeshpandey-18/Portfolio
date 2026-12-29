import { useState } from 'react';
import { motion } from 'framer-motion';
import { CONSTELLATION_NODES, SKILL_CATEGORIES, SkillCategory } from '../../data/skills';
import { cn } from '../../utils/cn';

function accentStyles(accent: SkillCategory['accent']) {
  switch (accent) {
    case 'blue':
      return {
        badge: 'bg-accent-soft text-accent border-accent/15',
        dot: 'bg-accent',
      };
    case 'violet':
      return {
        badge: 'bg-violet-tint text-violet-soft border-violet-soft/15',
        dot: 'bg-violet-soft',
      };
    default:
      return {
        badge: 'bg-canvas text-ink border-border',
        dot: 'bg-ink',
      };
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative border-t border-border bg-canvas py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              02 — Technical Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Technologies &amp; engineering foundations I work with.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Curated from my coursework, certifications, and verified public repositories — focused on practical software building.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="no-scrollbar flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                selectedCategory === 'all'
                  ? 'bg-ink text-canvas'
                  : 'border border-border bg-surface text-muted hover:text-ink'
              )}
            >
              All Areas
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                  selectedCategory === cat.id
                    ? 'bg-ink text-canvas'
                    : 'border border-border bg-surface text-muted hover:text-ink'
                )}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Animated Skill Constellation Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-surface px-6 py-5 shadow-soft"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {CONSTELLATION_NODES.map((node, idx) => (
              <motion.span
                key={node}
                animate={{ y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
                transition={{
                  duration: 3.6 + (idx % 4) * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas px-3.5 py-1.5 font-mono text-xs font-medium text-ink shadow-sm transition-colors hover:border-accent/40 hover:text-accent"
              >
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    idx % 3 === 0 ? 'bg-accent' : idx % 3 === 1 ? 'bg-violet-soft' : 'bg-ink'
                  )}
                />
                {node}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Categorized Skill Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const styles = accentStyles(category.accent);
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-card"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">{category.title}</h3>
                    <p className="mt-1 text-xs text-muted">{category.subtitle}</p>
                  </div>
                  <span className={cn('mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full', styles.dot)} />
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-canvas/60 px-3 py-2.5 transition-all duration-200 hover:border-accent/40 hover:bg-surface"
                    >
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[10px] font-bold',
                          styles.badge
                        )}
                      >
                        {skill.short}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-ink">{skill.name}</p>
                        <p className="truncate text-[10px] text-subtle">{skill.tag}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
