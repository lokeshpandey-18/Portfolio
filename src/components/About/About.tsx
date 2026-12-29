import { motion } from 'framer-motion';
import {
  Calendar,
  GraduationCap,
  Headphones,
  MapPin,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';

const INFO_CARDS = [
  { icon: MapPin, label: 'Location', value: PROFILE.location },
  { icon: GraduationCap, label: 'Degree', value: PROFILE.degree },
  { icon: Sparkles, label: 'University', value: PROFILE.university },
  { icon: Calendar, label: 'Expected Graduation', value: PROFILE.graduation },
];

export function About() {
  return (
    <section id="about" className="relative border-t border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              01 — About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Curious builder focused on practical, thoughtful software.
            </h2>

            {/* Minimal Personal Profile Card */}
            <div className="mt-8 rounded-2xl border border-border bg-canvas p-6">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink font-display text-xl font-bold text-canvas">
                  {PROFILE.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{PROFILE.name}</h3>
                  <p className="text-sm text-muted">Frontend Developer &amp; BCA Student</p>
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Freelancing Now
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {INFO_CARDS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 rounded-xl border border-border/80 bg-surface p-3.5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                          {item.label}
                        </p>
                        <p className="text-sm font-medium text-ink">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-[1.8] text-muted sm:text-lg">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx} className={idx === 0 ? 'font-medium text-ink' : ''}>
                  {para}
                </p>
              ))}
            </div>

            {/* Focus Areas Grid */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
              {[
                {
                  title: 'Full-Stack Web',
                  desc: 'Responsive frontends paired with Node.js, Express, and cloud databases.',
                },
                {
                  title: 'Developer Tools',
                  desc: 'Browser utilities and local apps that simplify reading, editing, and learning.',
                },
                {
                  title: 'Android & Offline',
                  desc: 'Practical mobile applications built with Kotlin, Jetpack Compose, and Capacitor.',
                },
              ].map((focus) => (
                <div
                  key={focus.title}
                  className="rounded-xl border border-border bg-canvas/70 p-4 transition-colors duration-200 hover:border-accent/40 hover:bg-surface"
                >
                  <h3 className="font-display text-sm font-bold text-ink">{focus.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{focus.desc}</p>
                </div>
              ))}
            </div>

            {/* Strengths, Growth Area & Hobbies */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Strengths & Growth */}
              <div className="rounded-2xl border border-border bg-canvas/60 p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
                  Strengths &amp; Mindset
                </p>
                <div className="mt-3.5 space-y-3">
                  {PROFILE.strengths.map((item, idx) => (
                    <div key={item.label} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        {idx === 0 ? (
                          <Target className="h-3.5 w-3.5" />
                        ) : (
                          <Zap className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">{item.label}</p>
                        <p className="text-[11px] leading-relaxed text-muted">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-start gap-2.5 border-t border-border/70 pt-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-tint text-violet-soft">
                      <TrendingUp className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        {PROFILE.growthArea.label}{' '}
                        <span className="font-normal text-subtle">(Weakness)</span>
                      </p>
                      <p className="text-[11px] leading-relaxed text-muted">
                        {PROFILE.growthArea.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hobbies & Interests */}
              <div className="rounded-2xl border border-border bg-canvas/60 p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
                  Beyond Code
                </p>
                <p className="mt-1.5 text-xs text-muted">
                  Things that keep me energized, balanced, and creative outside programming.
                </p>
                <div className="mt-4 space-y-2.5">
                  {PROFILE.hobbies.map((hobby, idx) => (
                    <div
                      key={hobby.label}
                      className="flex items-center gap-3 rounded-xl border border-border/80 bg-surface p-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        {idx === 0 ? (
                          <Trophy className="h-4 w-4" />
                        ) : (
                          <Headphones className="h-4 w-4" />
                        )}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">{hobby.label}</p>
                        <p className="text-[11px] text-subtle">{hobby.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
