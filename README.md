# MOHD MEHDI — Full Stack Developer

## Live Portfolio

🌐 [Visit My Portfolio](https://mohd.mehdi-portfolio.workers.dev/)

A cinematic, responsive personal developer portfolio representing **MOHD MEHDI** — **Full Stack Developer | Software Developer**, built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **React Three Fiber / Three.js**.

[![Next.js](https://img.shields.io/badge/Next.js-15.5-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=080810)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.174-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=080810)](https://gsap.com/)

**Repository:** https://github.com/Mohmmadmehdi21/Portfolio

---

## About the Portfolio

This website showcases my journey as a Computer Science Engineering student and Full Stack Developer focused on practical web and mobile software engineering.

It brings together:
- **Professional introduction** with real portrait photography and editorial typography
- **Technical skills ecosystem** built around verified software development technologies
- **GitHub-verified project showcase** with dedicated detail pages
- **Education** (B.Tech in Computer Science Engineering, APJ Abdul Kalam Technical University, Lucknow)
- **Achievements & leadership** (IDE Bootcamp, Smart India Hackathon college-level shortlisting 2025 & 2026, ISTE Core Member & Technical Head)
- **Growth timeline & beyond-coding perspective**
- **Dedicated personal photography gallery** (`/personal-gallery`) including workspace, team, presentations, and a 15-hour Flutter Development Workshop (online & offline sessions)
- **Validated contact workflow** and print-ready resume view (`/resume`)

---

## Implemented Features

- **Responsive Design Support:** Fluid mobile-first layout tuned from 320px phones through tablets, laptops, and wide desktop screens with zero horizontal overflow, accessible 44px touch targets, and WCAG AA solid-purple button contrast (`--accent-solid`).
- **Interactive Navigation:** Fixed desktop navbar with active section tracking, smooth anchor scrolling, frame-throttled scroll progress indicator, and accessible full-screen mobile menu.
- **Cinematic Intro & Scroll Choreography:** Session-aware skippable preloader, lightweight `IntersectionObserver`-backed reveal animations, text reveals, parallax hero depth, magnetic buttons, and `prefers-reduced-motion` support.
- **Interactive 3D Hero & Tech Stack Visualization:** Lazy-loaded React Three Fiber / Three.js geometric core and interactive orbiting skills ecosystem using native WebGL `<sprite>` labels, raycast pointer interactions, WebGL error boundaries, `IntersectionObserver` off-screen pausing, and mobile/no-WebGL fallbacks.
- **GitHub-Verified Project Showcase:** Filterable project showcase with dedicated static detail routes for:
  - [`ResolveX`](https://github.com/Mohmmadmehdi21/ResolveX) (`/projects/resolvex`) — Full-stack society management monorepo (Next.js, Expo React Native, TypeScript, Firebase)
  - [`ExpenseTracker`](https://github.com/Mohmmadmehdi21/ExpenseTracker) (`/projects/expensetracker`) — Flutter & Firebase expense, budgeting, and PDF/Excel reporting app
  - [`CollageApp`](https://github.com/Mohmmadmehdi21/CollageApp) (`/projects/collageapp`) — Multi-screen Flutter & Firebase student campus prototype
- **Dedicated Personal Gallery (`/personal-gallery`):** Category-grouped responsive masonry layout preserving natural aspect ratios, lazy-loaded images, category filters, and a full-screen **Lightbox** with Previous/Next buttons, keyboard navigation (`←` / `→` / `Esc`), and body scroll lock.
- **Validated Contact Form & API (`/api/contact`):** Client and server Zod validation, honeypot field, submit-timing check, IP rate limiting, Resend or HTTPS webhook delivery, and an honest HTTP `503` pre-filled `mailto:` fallback when no mail provider is configured.
- **Main Sections:** Hero, About Me, Philosophy, Skills & Tech Stack, Featured Projects, Achievements & Leadership, Growth Timeline (Journey), Beyond Coding, Currently Exploring, Contact, and Footer.
- **SEO & Utility Routes:** Dynamic Open Graph metadata, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, custom `404` page, and print-ready `/resume` page.
- **Dual Hosting Config:** Standard Next.js build plus `vinext` / Cloudflare Workers build configuration (`vite.config.ts`, `cloudflare.config.ts`).

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js `15.5` (App Router), React `19` |
| **Language** | TypeScript `5.7`, JavaScript |
| **Styling** | Tailwind CSS `v4` (`@tailwindcss/postcss`), custom CSS variables |
| **Fonts** | `Space Grotesk`, `Inter`, `Space Mono` (via `next/font/google`) |
| **Animation** | GSAP `3.15` + ScrollTrigger |
| **3D Graphics** | Three.js `0.174`, React Three Fiber `9`, Drei `10` |
| **Icons & Utilities** | Lucide React, `clsx`, `tailwind-merge` |
| **Validation** | Zod `3` |
| **Tooling** | ESLint `9` (`eslint-config-next`), PostCSS |

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── certificates/                # Optional certificate images
│   ├── images/
│   │   ├── profile.jpg              # Personal profile photograph
│   │   ├── beyond-backdrop.jpg      # Beyond Coding atmospheric backdrop
│   │   ├── hero-crystal-fallback.jpg# Hero WebGL fallback visual
│   │   └── gallery/                 # Personal gallery photos
│   │       └── workshop/            # Online (privacy-obscured) & offline workshop photos
│   ├── projects/                    # Optional real project screenshots
│   ├── resume/                      # Optional downloadable PDF resume
│   ├── favicon.svg
│   └── og-image.jpg
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts     # Validated contact endpoint
│   │   ├── personal-gallery/page.tsx# Dedicated gallery route
│   │   ├── projects/[slug]/page.tsx # Static project detail pages
│   │   ├── resume/page.tsx          # Print-ready resume route
│   │   ├── globals.css
│   │   ├── layout.tsx               # Root layout, fonts, SEO & JSON-LD
│   │   ├── not-found.tsx            # Custom 404 page
│   │   ├── page.tsx                 # Main portfolio landing page
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── 3d/                      # HeroScene, TechEcosystem, ParticleBackground, ErrorBoundary
│   │   ├── animations/              # ScrollReveal, TextReveal, MagneticButton
│   │   ├── gallery/                 # PersonalGalleryClient (masonry + lightbox)
│   │   ├── layout/                  # Navbar, MobileMenu, Footer, CustomCursor, ScrollProgress
│   │   ├── sections/                # Preloader, Hero, About, Philosophy, Skills, Projects,
│   │   │                            # Achievements, Journey, BeyondCoding, Exploring, Contact
│   │   └── ui/                      # Button, ProjectCard, ProjectMockup, SectionHeading, PrintResumeButton
│   ├── data/                        # Centralized editable config (profile, skills, projects,
│   │                                # achievements, journey, gallery, social)
│   ├── hooks/                       # useMediaQuery, useReducedMotion
│   └── lib/                         # animations, utils, validation
├── .env.example                     # Safe environment variable template
├── .gitignore
├── GITHUB_PROJECT_AUDIT.md          # Public GitHub repository audit
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Installation & Local Setup

```bash
git clone https://github.com/Mohmmadmehdi21/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Configuration

Copy `.env.example` to `.env.local` and supply values only when enabling optional integrations:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, Open Graph, sitemap, and robots |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional phone number (only shown if `showPhonePublicly: true` in `src/data/profile.ts`) |
| `RESEND_API_KEY` | Optional Resend API key for live contact form delivery |
| `CONTACT_TO_EMAIL` | Destination email address for contact submissions |
| `CONTACT_FROM_EMAIL` | Verified Resend sender email address |
| `CONTACT_WEBHOOK_URL` | Optional HTTPS webhook alternative (e.g., Formspree) |

Never commit `.env`, `.env.local`, or real API keys.

---

## Available Commands

From `package.json`:

```bash
npm run dev           # Start Next.js development server (Turbopack)
npm run build         # Build optimized Next.js production bundle
npm run start         # Start Next.js production server
npm run lint          # Run ESLint checks
npm run typecheck     # Run Next.js typegen + TypeScript check (tsc --noEmit)
npm run dev:vinext    # Start Vite/vinext dev server on port 3001
npm run build:vinext  # Build vinext / Cloudflare Workers bundle
npm run start:vinext  # Preview built vinext bundle
```

---

## Visual Preview & Existing Assets

Actual visual assets included in the repository:

| Open Graph Preview | Personal Gallery — Workspace |
| --- | --- |
| ![Portfolio Open Graph Visual](public/og-image.jpg) | ![Workspace Desk Setup](public/images/gallery/workspace-desk.webp) |

| Personal Gallery — Presentation | Personal Gallery — Offline Workshop |
| --- | --- |
| ![System Architecture Presentation](public/images/gallery/presentation-architecture.jpg) | ![Offline Flutter Workshop](public/images/gallery/workshop/offline-lab-demo.jpg) |

*(Additional real photos are organized under `public/images/gallery/` and documented inside `src/data/gallery.ts`.)*

---

## Contact

- **Name:** Mohd Mehdi
- **GitHub:** https://github.com/Mohmmadmehdi21
- **LinkedIn:** https://www.linkedin.com/in/mohdmehdi21
- **Email:** [mohmmadmehdi44@gmail.com](mailto:mohmmadmehdi44@gmail.com)
