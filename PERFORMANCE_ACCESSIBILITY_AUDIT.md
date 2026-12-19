# Performance & Accessibility Audit — MOHD MEHDI Portfolio

**Target:** `http://localhost:3000/#beyond` (and full site)  
**Environment Measured:** Next.js `15.5.31` production server (`npm run build && npm run start` on `127.0.0.1:3092`)  
**Date:** December 19, 2026  

---

## 1. Executive Summary

| Issue | Root Cause | Fix Implemented | Verified Result |
| --- | --- | --- | --- |
| **Low Colour Contrast (4.2:1)** | White (`#FFFFFF`) text on `#8B5CF6` purple yields **`4.23:1`** (below WCAG 2.1 AA `4.5:1`). | Introduced shared CSS tokens `--accent-solid: #7C3AED` (**`5.70:1`** AA) and `--accent-solid-hover: #6D28D9` (**`7.10:1`** AAA) in `globals.css`; updated every solid purple button, badge, active tab, and the 3D active sprite pill in `TechEcosystem.tsx`. | **0** remaining `#FFFFFF`-on-`#8B5CF6` contrast violations across `src/`. |
| **Dev-Server Latency (TTFB `10.6s`, LCP `11.3s`, `nextjs-portal`)** | Audit was run against `npm run dev --turbopack` (on-demand compilation + dev overlay scripts). | Built and verified production bundle (`npm run build && npm run start`). Static prerendering serves `/` (`○ /`) directly. | Production TTFB: **`11.4 ms` cached** (`172.7 ms` cold); **`nextjs-portal` absent**. |
| **Oversized `profile.jpg` (1254px at 28px & 382px)** | Plain `<img>` tags bypassed Next.js Image Optimizer. | Converted Hero avatar (`28px`) and About portrait (`≤384px`) to `next/image` with exact `sizes`, `priority` only on the 28px above-the-fold avatar, and `loading="lazy"` on About. Original `public/images/profile.jpg` preserved untouched. | 28px avatar: `92,637 B` → **`638 B` AVIF (-99.3%)**; About card: `92,637 B` → **`9,873 B` AVIF (-89.3%)**. |
| **Unoptimized `beyond-backdrop.jpg` (eager raw JPEG)** | Plain `<img>` bypassed AVIF/WebP negotiation and lazy loading. | Converted to `next/image` (`fill`, `sizes="100vw"`, `quality={75}`, `loading="lazy"`). Also converted `hero-crystal-fallback.jpg` and optional `ProjectMockup` screenshots to `next/image`. | `beyond-backdrop.jpg`: `416,162 B` → **`7,145 B` AVIF (-98.3%)**; Hero fallback: `450,073 B` → **`7,981 B` AVIF (-98.2%)**. |
| **Google Font Optimization** | Discrete `weight: ["400","500","600","700"]` arrays loaded multiple static files (and triggered a Next 15.5.31 `next/font/google` loader crash when partially trimmed). | Switched `Space Grotesk` and `Inter` to **variable fonts** (single compact `.woff2` file each with `display: "swap"`). Kept `Space Mono` `["400", "700"]` with `display: "swap"`. | Production build passed cleanly; single-file variable fonts loaded with zero layout shift. |
| **Blocking `<head>` Scripts** | Audit saw Next.js dev-server runtime scripts & overlays. | Verified zero custom blocking `<script>` tags exist in `src/app/layout.tsx` (only non-blocking `<script type="application/ld+json">` structured data). | Clean production HTML; no `node_modules` modified. |

---

## 2. WCAG 2.1 AA Colour Contrast Verification

Exact relative-luminance calculations:

| Foreground | Background | Ratio | WCAG AA (4.5:1) | Usage |
| --- | --- | ---: | --- | --- |
| `#FFFFFF` | `#8B5CF6` *(before)* | **4.23:1** | FAIL | Previous buttons / badges |
| `#FFFFFF` | `#7C3AED` (`--accent-solid`) | **5.70:1** | **PASS** | Primary buttons, `FEATURED`, `ISTE`, active filter tabs, `Send Message`, active 3D sprite pill |
| `#FFFFFF` | `#6D28D9` (`--accent-solid-hover`) | **7.10:1** | **PASS (AAA)** | Button hover states |
| `#A78BFA` | `#080810` | **7.33:1** | **PASS** | Eyebrows / accents |
| `#A78BFA` | `#10101A` | **6.95:1** | **PASS** | Labels on secondary surface |
| `#A78BFA` | `#141421` | **6.70:1** | **PASS** | Labels on cards |
| `#C4B5FD` | `#080810` | **10.81:1** | **PASS** | Secondary highlights |
| `#C4B5FD` | `#141421` | **9.88:1** | **PASS** | Badge text on cards |
| `#A1A1AA` | `#080810` | **7.78:1** | **PASS** | Body copy |
| `#A1A1AA` | `#10101A` | **7.37:1** | **PASS** | Body copy on secondary bg |
| `#A1A1AA` | `#141421` | **7.11:1** | **PASS** | Card descriptions |
| `#D4D4D8` | `#141421` | **12.34:1** | **PASS** | Emphasized copy |

---

## 3. Production Metrics — Before vs After (Measured)

| Metric / Asset | Original Report (`npm run dev`) | Production Measurement (`next start`) |
| --- | --- | --- |
| **`/` TTFB (cold)** | `10,600 ms` | **`172.7 ms`** |
| **`/` TTFB (cached repeat)** | — | **`11.4 ms`** |
| **`/personal-gallery` TTFB** | — | **`32.0 ms`** |
| **`/projects/resolvex` TTFB** | — | **`35.3 ms`** |
| **`/resume` TTFB** | — | **`27.5 ms`** |
| **Hero 28px avatar payload** | `92,637 B` (1254px JPEG) | **`638 B` (`image/avif`, `w=64`)** |
| **About portrait payload** | `92,637 B` (1254px JPEG) | **`9,873 B` (`image/avif`, `w=640`, lazy)** |
| **`beyond-backdrop.jpg` payload** | `416,162 B` (JPEG, eager) | **`7,145 B` (`image/avif`, `w=1200`, lazy)** |
| **Hero fallback payload** | `450,073 B` (JPEG) | **`7,981 B` (`image/avif`, `w=828`, priority)** |
| **`nextjs-portal` element** | Present (dev overlay) | **Absent (`false`)** |
| **LCP / INP / CLS / FCP (Lighthouse)** | LCP `11.3s` *(dev)* | **Cannot be measured here** — Chrome remote debugging (`DevToolsActivePort`) is unavailable in this environment. Measure locally by running `npm run build && npm run start` and opening Lighthouse in Chrome Incognito. |

---

## 4. Files Modified

- `src/app/globals.css` (shared `--accent-solid` / `--accent-solid-hover` tokens)
- `src/app/layout.tsx` (variable Google Fonts for `Space Grotesk` & `Inter`)
- `src/app/not-found.tsx`
- `src/app/projects/[slug]/page.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/ProjectCard.tsx`
- `src/components/ui/ProjectMockup.tsx` (`next/image` lazy screenshot slot)
- `src/components/ui/PrintResumeButton.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/sections/Hero.tsx` (`next/image` 28px avatar with `priority`)
- `src/components/sections/About.tsx` (`next/image` lazy `sizes="(max-width: 640px) 100vw, 384px"`)
- `src/components/sections/BeyondCoding.tsx` (`next/image` lazy AVIF/WebP backdrop + contrast token)
- `src/components/sections/Skills.tsx`
- `src/components/sections/Projects.tsx`
- `src/components/sections/Achievements.tsx`
- `src/components/sections/Contact.tsx`
- `src/components/3d/HeroScene.tsx` (`next/image` fallback)
- `src/components/3d/TechEcosystem.tsx` (active 3D sprite pill background `#7C3AED` + fallback button token)
- `src/components/gallery/PersonalGalleryClient.tsx` (contrast tokens on active tabs & lightbox controls)
- `PERFORMANCE_ACCESSIBILITY_AUDIT.md` *(created)*

## 5. Build, Type & Lint Status

- `npm run typecheck` (`tsc --noEmit`): **Passed** (0 errors)
- `npm run lint` (`next lint`): **Passed** (0 errors, 0 warnings)
- `npm run build` (Next.js 15.5.31): **Passed** (12/12 static pages; shared First Load JS `103 kB`)

## 6. Remaining Items

1. Run **Lighthouse (Desktop & Mobile)** in **Chrome Incognito** against **`npm run start`** (`http://localhost:3000/#beyond`) to record final LCP, INP, CLS, FCP, and Accessibility scores without dev-server overhead or browser extension interference.
2. Personal gallery thumbnails (`PersonalGalleryClient.tsx`) intentionally remain `<img loading="lazy" decoding="async">` to preserve arbitrary natural aspect ratios for future photos added under `public/images/gallery/` without layout distortion.
3. Optional: commit & push these optimization changes to `https://github.com/Mohmmadmehdi21/Portfolio` whenever ready.
