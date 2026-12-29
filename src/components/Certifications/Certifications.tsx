import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Cloud, Code2, Linkedin, ShieldCheck, Terminal } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../../data/certifications';
import { PROFILE } from '../../data/profile';

function CertIcon({ icon }: { icon: CertificationItem['icon'] }) {
  switch (icon) {
    case 'code':
      return <Code2 className="h-5 w-5" />;
    case 'terminal':
      return <Terminal className="h-5 w-5" />;
    case 'cloud':
      return <Cloud className="h-5 w-5" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5" />;
  }
}

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-border bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              06 — Certifications
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Verified certifications from my resume.
            </h2>
            <p className="mt-2 text-sm text-muted">
              All certificate copies are uploaded on my LinkedIn profile.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas px-3.5 py-1.5 font-mono text-xs text-muted">
              <Award className="h-3.5 w-3.5 text-accent" />
              {CERTIFICATIONS.length} Listed Credentials
            </div>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
            >
              <Linkedin className="h-3.5 w-3.5" />
              View on LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-canvas/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-surface hover:shadow-card"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-white">
                  <CertIcon icon={cert.icon} />
                </div>
                <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-widest text-subtle">
                  {cert.category}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-ink">
                  {cert.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">{cert.description}</p>
              </div>
              <div className="mt-5 border-t border-border/70 pt-3">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  Uploaded on LinkedIn
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
