# Portfolio Audit Report — MOHD MEHDI

**Project:** `.` (Next.js 15.5.31, React 19, TypeScript, Tailwind CSS v4, GSAP, React Three Fiber)  
**Audit Date:** December 19, 2026  

This audit documents every verified bug, asset gap, accessibility issue, animation risk, and performance bottleneck identified across the existing codebase before modifying code.

---

## Verified Issues & Implementation Plan

| ID | Severity | Area | File(s) | Issue Description & Root Cause | Recommended Fix | Planned Status |
| --- | --- | --- | --- | --- | --- | --- |
| **AUD-01** | **High** | Profile Photo | `public/images/profile.jpg`, `src/data/profile.ts`, `src/components/sections/About.tsx`, `src/components/sections/Hero.tsx` | Actual user portrait was not yet placed at `public/images/profile.jpg` and `hasProfileImage` remained `false`. About card rendered bottom metadata text over the photo with no contrast scrim and used `aspect-[4/5]` which slightly crops a 1:1 (`1254x1254`) portrait. | Copy the exact supplied JPEG unchanged to `public/images/profile.jpg`, enable `hasProfileImage: true`, switch frame to `aspect-square` with `object-cover object-top` + subtle bottom scrim, and display a crisp avatar thumbnail in the Hero identity pill (no facial edits or cropping). | Fix now |
| **AUD-02** | **Medium** | CSS / Quality | `src/app/globals.css` | Line 46 contained invalid CSS property `selection-background-color` (`::selection` on line 49 already implements text selection styling). Also missing `scroll-margin-top` on `section[id]` so fixed navbar can overlap top headings on anchor jumps. | Remove invalid property and add `section[id] { scroll-margin-top: 84px; }`. | Fix now |
| **AUD-03** | **Medium** | Animation / Scroll | `src/components/animations/ScrollReveal.tsx`, `src/components/animations/TextReveal.tsx`, `src/components/sections/Projects.tsx` | `clearProps: "transform"` leaves inline `opacity` if a reveal tween is interrupted. Switching project filter tabs changes document height without calling `ScrollTrigger.refresh()`, leaving downstream triggers misaligned. | Clear both `opacity,transform` after reveals, ensure `reducedMotion` resets visibility, and call `ScrollTrigger.refresh()` after project filter updates. | Fix now |
| **AUD-04** | **Medium** | Strict Mode / Intro | `src/components/sections/Preloader.tsx` | In React 19 Strict Mode (`reactStrictMode: true`), `useEffect` runs twice on initial mount; the first pass sets `sessionStorage.mm_intro_seen = "true"` and the second pass immediately hides the preloader. Skip button click also bubbles to parent handler. | Guard the `sessionStorage` check with a `useRef` flag and call `e.stopPropagation()` on the Skip Intro button. | Fix now |
| **AUD-05** | **Medium** | Accessibility | `src/components/layout/MobileMenu.tsx` | Closed mobile overlay used `aria-hidden={!open}` and `pointer-events-none` without `invisible` / `inert`, allowing keyboard Tab users to focus off-screen links inside the closed menu. | Add `invisible` when closed (`open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"`) so closed links exit tab order and screen-reader tree. | Fix now |
| **AUD-06** | **Medium** | Accessibility / Form | `src/components/sections/Contact.tsx` | Form inputs lacked `aria-invalid`, `aria-describedby`, and `autoComplete` hints; rapid Enter presses relied solely on button `disabled` after re-render. | Add `autoComplete`, `aria-invalid`, `aria-describedby`, and an immediate `if (status.kind === "loading") return;` guard inside `handleSubmit`. | Fix now |
| **AUD-07** | **Medium** | Performance | `src/components/layout/CustomCursor.tsx` | `requestAnimationFrame` loop ran continuously even while the mouse was idle, consuming CPU cycles. | Wake RAF on `mousemove` and automatically stop once the trailing ring converges within `0.15px` of the pointer. | Fix now |
| **AUD-08** | **Medium** | Performance / 3D | `src/components/3d/HeroScene.tsx`, `src/components/3d/TechEcosystem.tsx` | Three.js `<Canvas>` components kept rendering frames continuously even when scrolled completely out of view. | Add `IntersectionObserver` per canvas container and toggle `frameloop={inView ? "always" : "demand"}` so off-screen scenes pause GPU work. | Fix now |
| **AUD-09** | **Low** | Comment Hygiene | `src/components/sections/Hero.tsx` | Stale code comment on line 180 read `Interactive 3D Intelligence Core`. | Update comment to `Interactive 3D Geometric Core`. | Fix now |
| **AUD-10** | **Low** | Unused Assets | `public/images/gallery/*` | Five image files exist (`presentation-architecture.jpg`, `presentation-discussion.jpg`, `team-community.webp`, `workspace-desk.webp`, `workspace-night.webp`) that are not referenced anywhere in `src/`. | Do not delete blindly; leave preserved and document in final report so the owner can wire or remove them intentionally. | Document only |
| **AUD-11** | **Low** | External Config | `src/app/api/contact/route.ts`, `.env.local` | Live contact email delivery requires `RESEND_API_KEY` or `CONTACT_WEBHOOK_URL` environment variable; currently returns honest HTTP `503` fallback with pre-filled `mailto:`. | Leave honest fallback intact; configure key during deployment. | Requires external config |
| **AUD-12** | **Low** | External Asset | `public/resume/MOHD_MEHDI_Resume.pdf` | Direct PDF download awaits placement of the PDF file (`hasResumePdf: false`); `/resume` print-ready route serves as active zero-404 fallback. | Leave working `/resume` route intact and document in final report. | Requires external asset |

---

## Verified Clean Areas

- Exact display name `MOHD MEHDI` across UI, metadata, and JSON-LD.
- Zero AI/Automation portfolio content and zero AlphaFlask references in `src/` or `public/`.
- Exact GitHub (`https://github.com/Mohmmadmehdi21`) and LinkedIn (`https://www.linkedin.com/in/mohdmehdi21`) URLs wired consistently.
- All 3 GitHub-verified project routes (`/projects/resolvex`, `/projects/expensetracker`, `/projects/collageapp`) compile statically.
- Verified `Achievements & Leadership` section contains only the 3 requested entries (`IDE Bootcamp`, `SIH 2025 & 2026 College Level`, `ISTE Core Member & Technical Head`).
- All fonts (`Space Grotesk`, `Inter`, `Space Mono`) load via `next/font/google` with `display: "swap"`.
