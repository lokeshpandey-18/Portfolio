import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-surface py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Identity */}
          <div className="flex items-center gap-3.5">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-ink font-display text-sm font-bold text-canvas">
              {PROFILE.initials}
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent" />
            </span>
            <div>
              <p className="font-display text-base font-bold text-ink">{PROFILE.name}</p>
              <p className="text-xs text-muted">{PROFILE.role}</p>
            </div>
          </div>

          {/* Quick Nav */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center self-start rounded-full border border-border bg-canvas text-ink transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent md:self-auto"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-subtle">
            © 2026 {PROFILE.name}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted transition-colors hover:text-ink"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted transition-colors hover:text-ink"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HackerRank"
              className="text-muted transition-colors hover:text-ink"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-muted transition-colors hover:text-ink"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
