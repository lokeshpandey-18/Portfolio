# Lokesh Pandey — 3D Developer Portfolio

A modern, light-themed, interactive 3D developer portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Drei**, **GSAP**, and **Framer Motion**.

## Features

- **Interactive 3D Developer Workspace** (`src/components/3D/`) with mouse-driven parallax, canvas-textured IDE monitor, floating cards, ambient lighting, soft shadows, and graceful WebGL fallback.
- **Filterable Project Showcase** (`src/data/projects.ts`) covering live deployments, repository-only builds, offline apps (with verified APK download instructions for RRB NTPC CBT-1), private creative work (with privacy protections), and unavailable deployment status handling.
- **Live GitHub REST API Integration** (`src/components/GitHub/`) with `localStorage` caching, error/rate-limit handling, and privacy filtering.
- **Centralized Data Architecture** under `src/data/` for easy updates to projects, skills, education, journey, and certifications.
- **Validated Contact Form + Vercel Serverless API** (`api/contact.ts`) with spam honeypot, server-side validation, and Resend email delivery (no fake success states).
- **Resume PDF Integration**: Place your original PDF at `public/Lokesh_Pandey_Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Environment Variables (Vercel)

Copy `.env.example` and configure in your Vercel project settings (never expose secrets with `VITE_`):

- `RESEND_API_KEY` — Your Resend API key for real contact form email delivery.
- `CONTACT_TO_EMAIL` — Destination inbox (`Lokeshpandey523@gmail.com`).
- `CONTACT_FROM_EMAIL` — Verified sender address (e.g. `Portfolio <onboarding@resend.dev>`).

## Deployment

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`npm run build` → `dist/`).
4. Add the environment variables above and place your resume PDF at `public/Lokesh_Pandey_Resume.pdf`.
5. Deploy.
