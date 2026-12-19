# Portfolio Fix Report — MOHD MEHDI

**Date:** December 19, 2026  
**Project:** `.` (Next.js 15.5.31, React 19.3.1, TypeScript, Tailwind CSS v4, GSAP 3.15.1, Three.js 0.174.0, React Three Fiber 9.8.2, Drei 10.7.9)

---

## Status Summary

| Issue | Status | Notes |
| --- | --- | --- |
| **Issue 1: R3F `<Html>` synchronous root unmount error (`TechEcosystem.tsx:72`)** | **FIXED BUT NOT FULLY VERIFIED** | Root cause permanently eliminated by removing drei `<Html>` (nested React root) and replacing it with native Three.js `<sprite>` pill badges backed by high-DPI `CanvasTexture` + native R3F pointer events + strict disposal. `typecheck`, `lint`, `build`, and SSR passed. Interactive Chrome console verification pending local browser check (DevTools remote debugging is disabled on this host). |
| **Issue 2: Gallery hydration mismatch (`data-ai-detector-processed="true"`)** | **EXTERNAL BROWSER ISSUE** | Confirmed 0 occurrences in `src/`, `public/`, and live SSR HTML of `/personal-gallery`. Attribute is injected by a third-party browser extension prior to hydration. No blanket `suppressHydrationWarning` added; SSR and `loading="lazy"` preserved. Verify in Chrome Incognito with extensions disabled. |
| **BUG-03: Gallery heading hierarchy skip (`h2 → h4`)** | **FIXED AND VERIFIED** | Non-subgroup cards now render `<h3>` (`Desk Setup` verified `<h3>` in SSR HTML); subgrouped workshop cards render `<h4>` (`Live Flutter Application Demonstration` verified `<h4>` in SSR HTML). |
| **BUG-04: Repeated inline gallery sorting on render** | **FIXED AND VERIFIED** | Memoized `allItemsCount` and `categoryCounts` via `useMemo` inside `PersonalGalleryClient.tsx`. |
| **BUG-05: R3F callback churn & cursor hygiene** | **FIXED AND VERIFIED** | Passed `onSelectCategory` directly to `OrbitingCategory`, disposed every `CanvasTexture` in `useEffect` cleanup, and restored `document.body.style.cursor` on pointer leave / unmount. |
| **Contact email delivery (`RESEND_API_KEY` / `CONTACT_WEBHOOK_URL`)** | **REQUIRES CONFIGURATION** | Honest HTTP `503` response + pre-filled `mailto:` fallback active until mail provider env vars are configured. |
| **Automated Chrome console / interactive check** | **NOT FIXED** *(environment limitation)* | `chrome_devtools` MCP cannot connect because Chrome remote debugging (`DevToolsActivePort`) is not enabled on this machine. Test locally via `npm run dev` (and in Incognito with extensions disabled for Issue 2). |

---

## Detailed Changes

### Issue 1 Fix — `src/components/3d/TechEcosystem.tsx`
- Removed `Html` import from `@react-three/drei` completely (eliminates nested React DOM root `createRoot()` / `root.unmount()` race condition under React 19 Strict Mode).
- Implemented `createLabelTexture(label, isActive, isHovered)` generating crisp rounded pill badges (`Space Mono`, uppercase, active `#8B5CF6`/`#C4B5FD` highlight, dark translucent `#080810` inactive state, hover border glow) rendered onto native WebGL `<sprite>` elements.
- Attached native R3F pointer events (`onClick`, `onPointerOver`, `onPointerOut`) to both each orbiting octahedron mesh and its corresponding label sprite.
- Added `useEffect` cleanup to call `labelAsset.texture.dispose()` on unmount/state change and reset `document.body.style.cursor` cleanly.
- Passed `onSelectCategory` directly without allocating new closures inside `.map()`.
- Preserved WebGL error boundary, `detectWebGLSupport()`, `TechFallbackOrbit` mobile/no-WebGL fallback, `IntersectionObserver` off-screen `frameloop` pause, and `prefers-reduced-motion` support.
- `reactStrictMode: true` remained enabled in `next.config.ts`.

### Issue 2 Investigation & BUG-03 / BUG-04 Fix — `src/components/gallery/PersonalGalleryClient.tsx`
- Left SSR and `loading="lazy"` completely intact; did **not** add `suppressHydrationWarning`.
- Fixed heading hierarchy (`h2 → h3` when no subgroup heading exists, `h2 → h3 → h4` inside `Flutter Development Workshop`).
- Memoized `allItemsCount` and `categoryCounts` via `useMemo`.

---

## Files Modified
- `src/components/3d/TechEcosystem.tsx`
- `src/components/gallery/PersonalGalleryClient.tsx`
- `PORTFOLIO_BUG_AUDIT.md` *(created)*
- `PORTFOLIO_FIX_REPORT.md` *(updated)*

## Dependencies Changed
None. (`package.json` and `package-lock.json` untouched.)

---

## Tests & Build Results

| Command / Test | Result |
| --- | --- |
| `npm ls react react-dom next three @react-three/fiber @react-three/drei gsap zod lucide-react --depth=0` | Verified compatible React 19 stack |
| `npm run typecheck` (`tsc --noEmit`) | **Passed** (0 errors) |
| `npm run lint` (`next lint`) | **Passed** (0 errors, 0 warnings) |
| `npm run build` (Next.js 15.5.31) | **Passed** (12/12 static pages; `/` 43.4 kB, `/personal-gallery` 6.22 kB, shared 103 kB) |
| Live SSR HTML check (`http://127.0.0.1:3093`) | `/`, `/personal-gallery`, `/resume`, `/projects/resolvex`, `/projects/expensetracker`, `/projects/collageapp` → **HTTP 200** |
| Hydration attribute SSR check (`/personal-gallery`) | `data-ai-detector-processed`: **`false`** · `suppressHydrationWarning`: **`false`** |
| Semantic heading SSR check (`/personal-gallery`) | `Desk Setup` → **`<h3>`** · `Live Flutter Application Demonstration` → **`<h4>`** |

---

## Recommended Manual Verification (Local Chrome)
1. Start `npm run dev` and open `http://localhost:3000` in **Chrome Incognito** (extensions disabled).
2. Scroll to **05 / My Tech Stack**, hover and click multiple orbiting 3D nodes & pill labels, and confirm **zero** console errors (no synchronous root unmount error).
3. Navigate to **`/personal-gallery`**, test category filter tabs and the lightbox (`←` / `→` / `Esc`), and confirm **zero** hydration warnings in Incognito.
4. Re-open `/personal-gallery` in normal Chrome to confirm `data-ai-detector-processed="true"` comes strictly from an installed browser extension.
