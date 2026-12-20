# Responsive and Performance Audit

## Scope and original findings

The requested audit covers the homepage sections (navigation, hero, About, skills, projects, achievements, journey, Beyond the Screen, contact and footer), gallery/lightbox, resume, and project detail routes.

The 320px mobile inspection of the existing local page showed real hero overflow: the grid's implicit track expanded to about 813px, the badge was about 397px wide, and copy/CTA rows extended beyond the viewport. The global horizontal clipping concealed the overflow at the document edge. Other sections already use responsive grid breakpoints to stack or reduce columns, so the implementation retained those layouts and made focused changes.

Scroll work was also unnecessarily frequent: each ScrollReveal created its own GSAP/ScrollTrigger observer, ScrollProgress updated React state on scroll, ParticleBackground kept drawing while offscreen, and both 3D scenes began in the visible state before their observers ran.

## Responsive audit checklist

| Area | Finding/action |
|---|---|
| Navbar/mobile menu | Kept all links; improved menu button target and accessible expanded/controls state. |
| Hero | Fixed intrinsic grid expansion and mobile badge/text/CTA sizing. |
| About/profile | Existing responsive image container retained; gallery image sizing changes do not alter profile presentation. |
| Skills/projects/achievements/journey/Beyond/contact/footer | Reviewed existing responsive grid/stack breakpoints; no content or section removed. |
| Gallery/lightbox | Added intrinsic image dimensions and responsive `sizes`; retained the existing interaction. |
| Resume/project routes | Included in production build route generation; no route-specific redesign. |
| Dialogs and touch targets | Mobile menu control target increased to 44px. |

Required viewport widths: 320, 360, 375, 390, 430, 600, 768, 1024, 1280, 1440 and 1920px. The available browser session only exposed the old page on port 3000; a production server started on port 3100 but browser and local HTTP requests could not connect. Therefore only 320px was inspected, on the pre-change/stale page, to measure the original overflow. The full viewport matrix is not claimed as visually verified.

## Root causes and fixes

- **Hero overflow:** the mobile CSS grid had no explicit single-column track, allowing intrinsic child width to expand it. The grid now starts at one column, children have `min-width: 0`, badge contents can wrap, and heading sizing is fluid. Desktop grid breakpoint and composition remain.
- **ScrollReveal overhead/hidden content risk:** replaced per-instance GSAP triggers with a shared IntersectionObserver and lightweight transitions. Elements fail open to visible when observation/reduced-motion support is unavailable, and observers are cleaned up.
- **Scroll progress work:** updates the progress element directly on animation frames instead of causing React renders for scroll events; listener/frame cleanup is included.
- **Background rendering:** particle animation pauses when outside the viewport or document is hidden, uses a reduced pixel ratio on coarse pointers, and respects reduced motion. 3D scenes now wait for visibility and use a lower mobile pixel ratio.
- **Gallery layout shift:** gallery images now carry intrinsic dimensions and responsive sizing hints.
- **Mobile menu usability:** explicit accessible state and a larger touch target were added; navigation destinations were retained.

## Changed files

- `src/components/sections/Hero.tsx`
- `src/components/animations/ScrollReveal.tsx`
- `src/components/layout/ScrollProgress.tsx`
- `src/components/3d/ParticleBackground.tsx`
- `src/components/3d/HeroScene.tsx`
- `src/components/3d/TechEcosystem.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/layout/MobileMenu.tsx`
- `src/data/gallery.ts`
- `src/components/gallery/PersonalGalleryClient.tsx`
- `src/app/globals.css`

## Verification

- `npm run typecheck` — passed.
- `npm run lint` — passed with no ESLint warnings/errors (Next reports that `next lint` is deprecated).
- `npm run build` — passed on Next.js 15.5.31; static routes and all three project detail pages were generated. Homepage first-load JS reported as 211 kB; shared first-load JS as 103 kB. These are build bundle figures, not Lighthouse performance scores.
- `npm run start -- --port 3100` — server logged ready, but requests from the available browser and local HTTP client timed out. End-to-end production browser checks could not be completed.
- No Lighthouse run or mobile/desktop Core Web Vitals measurement was available. LCP, INP, CLS, FCP and TTFB remain unmeasured; no target attainment is claimed.
- No screenshots were captured for the final build. No clean Incognito comparison or final-build console/network check was possible in the available browser session.

## Remaining verification and configuration

No application credentials or production configuration were changed. The production build succeeds, but final responsive viewport checks, touch/keyboard walkthrough, production console/network inspection, and Lighthouse measurements should be run in a browser able to reach the production server. The reported hydration diff includes browser-injected attributes (`fdprocessedid`, `data-ai-detector-processed`) and an injected element; those signatures indicate extension interference, but extension-free verification was unavailable here, so this report does not claim to have independently confirmed their origin or to have reproduced a remaining application hydration mismatch.
