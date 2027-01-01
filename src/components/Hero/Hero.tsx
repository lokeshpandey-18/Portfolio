import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDownRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SceneWrapper } from '../3D/SceneWrapper';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-canvas pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle editorial grid background */}
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(65,105,225,0.18) 0%, rgba(109,106,232,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* Left Editorial Column */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="hero-reveal mb-5 flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 shadow-soft">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                {PROFILE.role}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1.5 dark:border-emerald-800/70 dark:bg-emerald-950/50">
              <span className="h-1.5 w-1.5 animate-pulse-subtle rounded-full bg-emerald-500" />
              <span className="font-mono text-[10px] font-medium text-emerald-800 dark:text-emerald-300">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          <h1 className="hero-reveal">
            <span className="mb-2 block font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {PROFILE.name}
            </span>
            <span className="block text-balance font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl xl:text-[3.75rem]">
              {PROFILE.headline}
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
            {PROFILE.supportingStatement}
          </p>

          <p className="hero-reveal mt-3 max-w-lg text-sm leading-relaxed text-subtle">
            {PROFILE.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:shadow-accent"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Lokesh Pandey Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-ink shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30"
            >
              <Download className="h-4 w-4 text-accent" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-reveal mt-9 flex items-center gap-3 border-t border-border pt-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-subtle">
              Connect
            </span>
            <div className="h-px w-6 bg-border" />
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HackerRank Profile"
              className="flex h-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Code2 className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right 3D Developer Workspace */}
        <div className="hero-reveal relative h-[360px] w-full sm:h-[440px] lg:col-span-6 lg:h-[580px]">
          <SceneWrapper />
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-subtle transition-colors hover:text-ink lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-7 w-px bg-gradient-to-b from-subtle to-transparent" />
      </a>
    </section>
  );
}
