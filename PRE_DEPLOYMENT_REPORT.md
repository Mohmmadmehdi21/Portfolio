# Final Pre-Deployment Audit Report — MOHD MEHDI Portfolio

**Audit Date:** December 19, 2026  
**Framework:** Next.js `15.5.31` (App Router), React `19.3.1`, TypeScript `5.7`, Tailwind CSS `v4`  
**GitHub Repository:** https://github.com/Mohmmadmehdi21/Portfolio (branch `main`, latest pushed commit `221e242`)  

## Overall Verdict: **READY FOR HOSTING** *(with optional pre/post-launch items noted below)*

All critical build, TypeScript, lint, runtime, security header, asset casing, SEO, contact validation, and image optimization checks passed against the production server (`npm run build && npm run start`). No deployment or GitHub push was performed during this audit.

---

## 1. Issues Discovered, Root Causes & Fixes Implemented

| ID | Severity | Issue & Root Cause | Fix Implemented | File(s) Modified |
| --- | --- | --- | --- | --- |
| **PD-01** | Medium | **Missing HTTP security headers & exposed `X-Powered-By` header:** `next.config.ts` shipped default headers without hardening directives. | Added `poweredByHeader: false` and global headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`. | `next.config.ts` |
| **PD-02** | Medium | **Production canonical/sitemap URL fallback:** `getSiteUrl()` fell back directly to `http://localhost:3000` if `NEXT_PUBLIC_SITE_URL` was unset on hosting platforms. | Added automatic HTTPS fallbacks using `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL` before defaulting to `http://localhost:3000`. | `src/lib/utils.ts` |
| **PD-03** | Low | **Unbounded in-memory rate-limit map:** `requestLog` in `/api/contact` retained expired IP keys indefinitely on long-lived Node servers. | Added opportunistic pruning of expired timestamps whenever `requestLog.size > 500`. | `src/app/api/contact/route.ts` |

*(Previous fixes already in place on `main`: WCAG AA `--accent-solid: #7C3AED` contrast token, `next/image` AVIF/WebP optimization, variable Google Fonts, native R3F `<sprite>` labels replacing drei `<Html>`, gallery heading hierarchy fix, Strict Mode `Preloader` guard, `MobileMenu` `invisible` focus fix, `CustomCursor` on-demand RAF, `IntersectionObserver` 3D off-screen pausing, and personal phone moved to env var.)*

---

## 2. Build, TypeScript, Lint & Production Server Results

| Check | Result |
| --- | --- |
| `npm run typecheck` (`tsc --noEmit`) | **Passed** (`0` errors) |
| `npm run lint` (`next lint`) | **Passed** (`0` errors, `0` warnings) |
| `npm run build` (Next.js 15.5.31) | **Passed** (`12/12` static pages; shared First Load JS `103 kB`) |
| Routes (`/`, `/personal-gallery`, `/resume`, `/projects/resolvex`, `/projects/expensetracker`, `/projects/collageapp`, `/sitemap.xml`, `/robots.txt`, `/favicon.svg`, `/og-image.jpg`) | All HTTP **`200`** |
| Excluded / Unknown Routes (`/projects/atlas-ai`, `/projects/alphaflask`, `/does-not-exist`) | All HTTP **`404`** |
| Contact API (`POST /api/contact`) | `invalid` → **`400`**, `honeypot` → **`400`**, `too-fast` → **`400`**, `unconfigured` → **`503`** (honest fallback, no fake success) |
| Static Asset & Exact-Case Check (Linux/Vercel safety) | **`20 / 20`** active assets **`OK`** with **`0`** case mismatches; only unused optional `/resume/MOHD_MEHDI_Resume.pdf` absent (safely gated by `hasResumePdf: false`) |
| Policy & Secret Scan (`src/`) | **`0`** hits (zero old name spellings, zero AI/automation terms, zero AlphaFlask references, zero secrets or hardcoded phone numbers) |

---

## 3. Security Findings & Dependency Audit

- **HTTP Response Headers (verified live on `/`):**
  - `x-content-type-options: nosniff`
  - `x-frame-options: DENY`
  - `referrer-policy: strict-origin-when-cross-origin`
  - `permissions-policy: camera=(), microphone=(), geolocation=()`
  - `strict-transport-security: max-age=63072000; includeSubDomains; preload`
  - `x-powered-by`: **`<absent>`**
- **Secrets & Env Files:** No `.env` / `.env.local` files exist in the repo; `.env.example` contains safe placeholders only; personal phone number is env-gated (`NEXT_PUBLIC_CONTACT_PHONE`).
- **`npm audit --omit=dev` (3 advisories — NOT auto-forced to avoid breaking major upgrades):**
  1. `postcss <=8.5.22` (transitive dependency inside `next@15.5.31`, build-time CSS processing; fix requires breaking `next@16.5.3`).
     - Advisories: `GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, `GHSA-r28c-9q8g-f849`.
  2. `zod <4.6.6` (runtime validator; fix requires breaking `zod@4.6.7`).
     - Advisory: `GHSA-mrhx-c7xc-m3w5` (memory exhaustion on oversized constrained collections). **Mitigation:** `contactSchema` validates only 5 flat bounded strings (`max(80)`, `max(120)`, `max(140)`, `max(3000)`, `max(0)`) with no arrays or nested collections.
  - **Recommendation:** Plan an intentional major upgrade to Next.js 16 + Zod 4 on a separate branch post-launch.

---

## 4. SEO Checklist (Verified Live on `/`)

- [x] `<title>` (`MOHD MEHDI | Full Stack Developer & Software Developer`)
- [x] Meta description (`name="description"`)
- [x] Canonical URL (`rel="canonical"`)
- [x] Open Graph tags (`og:title`, `og:image`, etc.)
- [x] Twitter Card (`twitter:card = summary_large_image`)
- [x] JSON-LD `Person` structured data (`application/ld+json`)
- [x] Favicon (`/favicon.svg` → HTTP `200`)
- [x] Sitemap (`/sitemap.xml` → HTTP `200`, includes `/`, `/personal-gallery`, `/resume`, and all 3 project detail routes)
- [x] Robots (`/robots.txt` → HTTP `200`, disallows `/api/`)

---

## 5. Performance & Accessibility Results (Measured on `next start`)

| Metric / Asset | Measured Value |
| --- | --- |
| `/` TTFB (cold / cached repeat) | **`177.7 ms`** / **`10.5 ms`** |
| `/personal-gallery` TTFB | **`34.2 ms`** |
| `/projects/resolvex` TTFB | **`36.0 ms`** |
| `/resume` TTFB | **`27.8 ms`** |
| `next/image` `profile.jpg` (`w=64` avatar) | **`638 B`** (`image/avif`) |
| `next/image` `profile.jpg` (`w=640` About) | **`9,873 B`** (`image/avif`, lazy) |
| `next/image` `beyond-backdrop.jpg` (`w=1200`) | **`7,145 B`** (`image/avif`, lazy) |
| `nextjs-portal` dev overlay present | **`false`** |
| WCAG AA contrast (`#FFFFFF` on `--accent-solid: #7C3AED`) | **`5.70:1` (PASS AA)**; hover `#6D28D9` **`7.10:1` (PASS AAA)**; `0` old `#FFFFFF`-on-`#8B5CF6` hits |

---

## 6. Remaining Blockers / Items That Could Not Be Verified

1. **Interactive Chrome / Responsive / Lighthouse Check (Cannot be verified here):** Automated Chrome DevTools connection is disabled on this machine (`DevToolsActivePort` missing). Before/right after hosting, verify visually in **Chrome Incognito** (extensions disabled): desktop + mobile layouts, lightbox keyboard nav, 3D Skills orbit clicking, and Lighthouse LCP/INP/CLS/FCP scores against `npm run start`.
2. **Optional Contact Email Delivery:** Configure `RESEND_API_KEY` (or `CONTACT_WEBHOOK_URL`) and `NEXT_PUBLIC_SITE_URL` in your hosting environment variables to enable live form email delivery (otherwise the form honestly returns HTTP `503` with a pre-filled `mailto:` draft).
3. **Optional PDF Resume:** Drop `public/resume/MOHD_MEHDI_Resume.pdf` and set `hasResumePdf: true` in `src/data/profile.ts` for direct PDF downloads (`/resume` print-ready view works cleanly in the meantime).
4. **Local Uncommitted Audit Changes:** The 3 targeted hardening edits from this audit (`next.config.ts`, `src/lib/utils.ts`, `src/app/api/contact/route.ts`) plus `PRE_DEPLOYMENT_REPORT.md` are **local only** (not committed or pushed to GitHub per instructions). Review and push them whenever you are ready to host.
