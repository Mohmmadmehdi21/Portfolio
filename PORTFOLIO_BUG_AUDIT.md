# Portfolio Bug Audit — MOHD MEHDI

**Project:** `.`  
**Stack (Verified via `npm ls --depth=0`):**
- `next@15.5.31`
- `react@19.3.1` & `react-dom@19.3.1`
- `three@0.174.0`
- `@react-three/fiber@9.8.2`
- `@react-three/drei@10.7.9`
- `gsap@3.15.1`
- `zod@3.25.76`
- `lucide-react@0.487.0`

**Config:** `reactStrictMode: true` (preserved — NOT disabled).

---

## Issue 1 — React Three Fiber Synchronous Root Unmount Error

- **Severity:** High (React runtime error / race condition)
- **Affected Files:** `src/components/3d/TechEcosystem.tsx` (lines 5, 72–84, 129–138)
- **Reported Stack Trace:** `OrbitingCategory` → `TechCore` → `TechEcosystem` → `Skills` → `HomePage`
- **Root Cause:**
  - `OrbitingCategory` rendered drei's `<Html center distanceFactor={9.5}>` component inside the R3F `<Canvas>`.
  - Drei's `<Html>` creates its own **nested React DOM root** (`createRoot`) managed inside R3F's reconciler. Under **React 19.3.1** + **React Strict Mode**, unmounting or reconciling `<Html>` triggers `root.unmount()` synchronously while React is already rendering/committing, causing React's race-condition error: *"Attempted to synchronously unmount a root while React was already rendering."*
  - Scan across `src/` confirmed zero manual `createRoot()` / `root.unmount()` calls and confirmed `TechEcosystem.tsx:72` was the **only** `<Html>` usage in the entire codebase.
- **Secondary Factor:** `TechCore` allocated a fresh inline closure `onSelect={() => onSelectCategory(cat.id)}` inside `.map()` on every render.

---

## Issue 2 — Personal Gallery Hydration Mismatch (`data-ai-detector-processed="true"`)

- **Severity:** Low (External browser interference — NOT an application bug)
- **Affected Files:** `src/components/gallery/PersonalGalleryClient.tsx:104`, `src/app/personal-gallery/page.tsx`
- **Root Cause Investigation:**
  - Full regex scan of `src/` and `public/` returned **0 occurrences** of `data-ai-detector-processed`.
  - Live SSR HTML check on `GET /personal-gallery` confirmed **`data-ai-detector-processed` is absent from server-rendered HTML** (`false`).
  - Zero `Math.random()`, `Date.now()`, `new Date()`, or `window`/`document` reads occur during initial SSR or client render inside `PersonalGalleryClient.tsx`, `personal-gallery/page.tsx`, or `src/data/gallery.ts`.
  - All keys (`item.id`, `category.id`, `subgroup.id`) and data ordering (`order` ascending) are strictly deterministic.
  - All GSAP `ScrollReveal` DOM mutations execute strictly inside `useEffect` (post-hydration).
- **Conclusion:** `data-ai-detector-processed="true"` is injected onto `<img>` tags by a **third-party browser extension** (an AI content/image detector extension) before React hydrates the SSR DOM. No application workaround or `suppressHydrationWarning` should be added.

---

## Issue 3 — Additional Audit Findings

| ID | Severity | Area | File | Technical Explanation |
| --- | --- | --- | --- | --- |
| **BUG-03** | Low | Accessibility / Heading Hierarchy | `src/components/gallery/PersonalGalleryClient.tsx` | Categories without subgroups (`My Workspace`, `Team & Community`, `Technical Presentations`) jumped directly from `<h2>` category title to `<h4>` item title, skipping `<h3>`. |
| **BUG-04** | Low | Performance / Re-renders | `src/components/gallery/PersonalGalleryClient.tsx` | `getSortedGalleryItems()` was called inline during render inside category filter button JSX (`All Moments` and per-category count badges), redundantly filtering/sorting on every render. |
| **BUG-05** | Low | R3F Callback / Resource Hygiene | `src/components/3d/TechEcosystem.tsx` | Inline arrow closure per orbit item inside `.map()` + pointer hover cursor state cleanup when replacing `<Html>` with native 3D sprites. |
| **NOTE-01** | Info | Theoretical Year Boundary | `src/components/layout/Footer.tsx:10` | `new Date().getFullYear()` runs during both SSR and client render. Deterministic year-round except at an exact UTC-vs-local New Year midnight boundary; left unchanged to avoid unnecessary edits. |
| **NOTE-02** | Info | External Config | `src/app/api/contact/route.ts` | Contact email delivery requires `RESEND_API_KEY` or `CONTACT_WEBHOOK_URL`; currently returns honest HTTP `503` fallback with `mailto:`. |
| **NOTE-03** | Info | Clean Verified Areas | `src/` | `ParticleBackground.tsx` runs `Math.random()` strictly inside `useEffect`. `Contact.tsx` sets `Date.now()` strictly inside `useEffect`. `useReducedMotion` / `useMediaQuery` initialize safely to `false` then sync in `useEffect`. `HeroScene.tsx` & `TechEcosystem.tsx` pause off-screen rendering via `IntersectionObserver`. `package.json` dependency versions (`react@19.3.1`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `three@0.174.0`, `next@15.5.31`) are peer-compatible for React 19 without downgrading. |
