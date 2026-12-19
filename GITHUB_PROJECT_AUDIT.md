# GitHub Project Audit Report — MOHD MEHDI

**GitHub Profile:** https://github.com/Mohmmadmehdi21  
**Audit Date:** December 19, 2026  
**Public Repositories Found:** 7  

This audit evaluates every publicly accessible repository under `Mohmmadmehdi21` for inclusion in the **MOHD MEHDI — Full Stack Developer** portfolio. Selection prioritizes real, non-AI software engineering projects with meaningful functionality, clear structure, and verifiable stacks.

---

## Summary Table

| # | Repository | URL | Primary Language(s) | Classification | Status (Evidence-Based) |
| --- | --- | --- | --- | --- | --- |
| 1 | **ResolveX** | https://github.com/Mohmmadmehdi21/ResolveX | TypeScript, JavaScript, CSS | **FEATURED** | Production-oriented monorepo (demo data + Firebase wiring) |
| 2 | **ExpenseTracker** | https://github.com/Mohmmadmehdi21/ExpenseTracker | Dart, Flutter (Firebase) | **FEATURED** | Near-complete / functional mobile application |
| 3 | **CollageApp** | https://github.com/Mohmmadmehdi21/CollageApp | Dart, Flutter (Firebase) | **ADDITIONAL** | Active prototype / multi-screen campus app |
| 4 | **medisimbio** | https://github.com/Mohmmadmehdi21/medisimbio | Dart, Kotlin | **EXCLUDED** | Excluded — AI-powered healthcare repository |
| 5 | **Ocean-Embed** | https://github.com/Mohmmadmehdi21/Ocean-Embed | Dart, C++, HTML | **EXCLUDED** | Excluded — AI-powered ocean intelligence repository |
| 6 | **e-commerce** | https://github.com/Mohmmadmehdi21/e-commerce | Dart (Flutter template) | **EXCLUDED** | Excluded — Early starter exercise (`lib/main.dart` only) |
| 7 | **AlphaFlask** | *(not linked — permanently excluded)* | *(not used)* | **EXCLUDED (PROHIBITED)** | Permanently excluded by explicit owner instruction |

---

## Selected Featured Projects

### 1. ResolveX
- **Repository:** https://github.com/Mohmmadmehdi21/ResolveX
- **Demo URL:** None listed (`homepage: null`)
- **Classification:** `FEATURED`
- **Last Pushed:** 2026-11-24
- **Commit History:** 1 initial monorepo commit containing full web, mobile, shared packages, and Firebase backend code.
- **Verified Stack:**
  - Web: Next.js (`^16.3.4`), React (`^19.2.3`), TypeScript (`^5.9.0`), Tailwind CSS, Framer Motion, Recharts, React Hook Form, Zod, Zustand, Sonner, Lucide React
  - Mobile: Expo (`^57.0.19`), Expo Router, React Native (`^0.86.3`), AsyncStorage, Expo Camera, Image Picker, Location, Notifications
  - Backend: Firebase Authentication, Cloud Firestore (rules & indexes), Firebase Storage, Firebase Cloud Functions (`firebase-admin`, `firebase-functions`)
  - Monorepo: npm workspaces (`apps/web`, `apps/mobile`, `packages/types`, `packages/utils`, `packages/ui`, `firebase/functions`)
- **Why Selected:** Largest and most architecturally complete software engineering repository on the account. Implements real full-stack modeling (`Society -> Tower -> Flat -> Household -> Multiple Resident Users`), role-based web admin/staff/resident views, Expo mobile app, complaint escalation timelines, bills, amenities, visitors, community feed, and Firebase security rules/functions.
- **Portfolio Framing Note:** Only core full-stack community management features are showcased. Optional helper utilities mentioned in the repo README are excluded from portfolio copy to keep the site strictly focused on Full Stack / Software Development.
- **Missing Assets / Docs:** No live deployment URL and no screenshots committed to the repo. (Uses interactive UI mockup on portfolio until real screenshots are added.)

### 2. ExpenseTracker
- **Repository:** https://github.com/Mohmmadmehdi21/ExpenseTracker
- **Demo URL:** None listed (`homepage: null`)
- **Classification:** `FEATURED`
- **Last Pushed:** 2026-08-21
- **Commit History:** 2 commits (`first commit`, `Full Code Push`).
- **Verified Stack:** Flutter, Dart (`^3.11.5`), Firebase Core, Firebase Auth, Cloud Firestore, Firebase Storage, Provider, `fl_chart`, `pdf`, `printing`, `excel`, `share_plus`, `image_picker`, `cloudinary_public`, `intl`, `google_fonts`, `path_provider`, `permission_handler`, HTTP
- **Source Structure (`lib/` — 19 files):** `auth_checker.dart`, `dashboard_screen.dart`, `add_expense_screen.dart`, `analytics_screen.dart`, `budget_screen.dart`, `reports_screen.dart`, `scan_screen.dart`, `profile_screen.dart`, `edit_profile_screen.dart`, `change_password_screen.dart`, `settings_screen.dart`, `login.dart`, `main_navigation_screen.dart`, `currency_service.dart`, `report_service.dart`, `app_colors.dart`, `theme_controller.dart`, `firebase_options.dart`, `main.dart`.
- **Why Selected:** Complete cross-platform personal finance workflow spanning authentication, Firestore persistence, charts/analytics, budgeting, currency formatting, PDF & Excel report generation with native sharing, Cloudinary uploads, and dark/light theme control.
- **Portfolio Framing Note:** Described strictly as a cross-platform expense tracking, budgeting, receipt-scanning, and reporting application. No AI/ML framing is used.
- **Missing Assets / Docs:** `README.md` still contains the default Flutter template, and no live URL or screenshots are committed.

---

## Selected Additional Project

### 3. CollageApp
- **Repository:** https://github.com/Mohmmadmehdi21/CollageApp
- **Demo URL:** None listed (`homepage: null`)
- **Classification:** `ADDITIONAL`
- **Last Pushed:** 2025-09-24
- **Commit History:** 10+ commits iterating through student portal screens including payment updates.
- **Verified Stack:** Flutter, Dart (`^3.9.2`), Firebase Core, Firebase Auth, Cloud Firestore, Google Maps Flutter, Geolocator, Lottie, Google Fonts, Marquee, Direct Phone Caller
- **Source Structure (`lib/` — 19 files):** `Welcome`, `login`, `Homepage`, `academiccalendar`, `attendancerecord`, `bulletinboard`, `feedback`, `hostel`, `library`, `mentalhealthsupport`, `notesandpyqs`, `payments`, `Qr`, `result`, `studentleave`, `timetable`, `logout`, `firebase_options.dart`, `main.dart`.
- **Why Selected:** Demonstrates real multi-screen mobile application development and Firebase integration for student campus workflows (attendance, timetable, hostel, library, notes/PYQs, results, leave requests, payments/QR, bulletin board).
- **Development Status:** Prototype / multi-screen student project (honestly labeled as such).
- **Missing Assets / Docs:** `README.md` still contains the default Flutter starter template, repository name contains a spelling typo (`CollageApp`), no live demo URL, and no screenshots committed (contains app assets `Welcome.json`, `logo.png`, `qr.jpg` under `android/assets/`).

---

## Excluded Repositories

### 4. medisimbio — EXCLUDED
- **Repository:** https://github.com/Mohmmadmehdi21/medisimbio
- **Reason:** Explicitly described on GitHub as an *"AI-powered healthcare ecosystem"*. Source inspection confirmed multiple AI-specific modules (`lib/models/ai_intake.dart`, `lib/screens/ai_health_screens.dart`, `lib/services/ai_health_service.dart`). Excluded under the strict policy prohibiting all AI-related projects on this portfolio.

### 5. Ocean-Embed — EXCLUDED
- **Repository:** https://github.com/Mohmmadmehdi21/Ocean-Embed
- **Reason:** Explicitly described on GitHub and `pubspec.yaml` as an *"AI-Powered Ocean Intelligence Platform"* featuring AI-based ocean data reconstruction. Excluded under the strict policy prohibiting all AI-related projects on this portfolio.

### 6. e-commerce — EXCLUDED
- **Repository:** https://github.com/Mohmmadmehdi21/e-commerce
- **Reason:** Early learning exercise described as *"My First Flutter App"*. Inspection of `lib/` confirmed only a single file (`lib/main.dart`) with default dependencies. Excluded per selection criteria against starter/practice repositories.

### 7. AlphaFlask — EXCLUDED (PERMANENT PROHIBITION)
- **Classification:** `EXCLUDED — PERMANENT`
- **Reason:** Explicitly prohibited from being showcased, mentioned, linked, or referenced anywhere on the portfolio website. Recorded here solely as an audit exclusion record.

---

## Additional Resume-Verified Experience (Non-GitHub)
Your resume also lists **WorkTrack** (Flutter + Firebase) and **FAUJI PG** (React.js + Supabase + PostgreSQL). Because the revised instructions require GitHub (`https://github.com/Mohmmadmehdi21`) to be the primary verified source for showcased projects, the portfolio's Featured/Additional showcase strictly displays the 3 verified GitHub repositories above (`ResolveX`, `ExpenseTracker`, `CollageApp`). If you later publish public repositories for WorkTrack or FAUJI PG, they can be added directly in `src/data/projects.ts`.
