export type ProjectMockupType = "resolvex" | "expensetracker" | "collageapp";

export interface ProjectFeature {
  title: string;
  description: string;
  status: "Implemented" | "In Progress" | "Planned";
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  filterGroup: "Full-Stack Monorepo" | "Mobile Applications";
  tier: "FEATURED" | "ADDITIONAL";
  status: string;
  featured: boolean;
  flagship?: boolean;
  timeframe: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  features: ProjectFeature[];
  technologies: string[];
  developmentApproach: string[];
  challengesAndLearnings: string[];
  mockupType: ProjectMockupType;
  screenshotPath?: string;
  repoUrl: string;
  demoUrl: string;
  accentColor: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "resolvex",
    number: "01",
    title: "RESOLVEX",
    subtitle: "Smart Society & Community Management Platform",
    category: "Full-Stack Monorepo | Next.js | React Native | Firebase",
    filterGroup: "Full-Stack Monorepo",
    tier: "FEATURED",
    status: "Production-Oriented Monorepo",
    featured: true,
    flagship: true,
    timeframe: "Updated November 2026",
    shortDescription:
      "A full-stack monorepo combining a Next.js web admin dashboard, an Expo React Native resident mobile app, shared TypeScript packages, and Firebase backend services for residential society management.",
    overview:
      "ResolveX models residential communities cleanly around a multi-resident hierarchy: Society -> Tower -> Flat -> Household -> Multiple Resident Users. Organized as an npm workspace monorepo, it includes a web dashboard (Next.js, TypeScript, Tailwind CSS, Recharts, Framer Motion), a cross-platform resident mobile app (Expo React Native + Expo Router), shared type/UI/utility packages, Firestore security rules and indexes, and Firebase Cloud Functions for notifications and escalation workflows. Sample demo society data (Ajanta Gen-X) is bundled for local previewing.",
    problemStatement:
      "Apartment societies often scatter complaints, household membership approvals, visitor entries, maintenance bills, facility bookings, and notices across disconnected spreadsheets and chat groups.",
    objectives: [
      "Model multiple resident accounts (owners, family members, tenants, pending requests) per flat cleanly.",
      "Unify resident self-service (Expo mobile app) and administrative dashboards (Next.js web app) over one shared TypeScript domain.",
      "Implement structured complaint timelines, escalation workflows, visitor logs, amenities, billing screens, and community posts.",
      "Enforce permissions and indexing at the backend layer with Firestore rules, indexes, and Cloud Functions.",
    ],
    features: [
      {
        title: "Multi-Resident Household Architecture",
        description:
          "Hierarchical data model supporting owners, co-owners, family members, tenants, and verification approval queues per flat.",
        status: "Implemented",
      },
      {
        title: "Next.js Web Admin & Resident Dashboard",
        description:
          "Dedicated routes for admin analytics (Recharts), verifications, households, complaints, facilities, services, staff, community, onboarding, and auth.",
        status: "Implemented",
      },
      {
        title: "Expo React Native Mobile App",
        description:
          "Tabbed resident experience covering Home, Society, Community, Complaints, Services, and More, plus auth/approval state screens.",
        status: "Implemented",
      },
      {
        title: "Firebase Backend & Cloud Functions",
        description:
          "Configured with Firebase Auth, Cloud Firestore rules/indexes, Storage services, and TypeScript Cloud Functions for notifications and escalation.",
        status: "Implemented",
      },
      {
        title: "Shared Monorepo Packages",
        description:
          "Reusable @resolvex/types, @resolvex/utils, and @resolvex/ui workspaces with validation schemas and preview seed scripts.",
        status: "Implemented",
      },
      {
        title: "Live Payment Gateway Wiring",
        description:
          "Billing and payment surfaces are currently modeled with mock payment flows ready for live provider credentials.",
        status: "Planned",
      },
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React 19",
      "Tailwind CSS",
      "Expo React Native",
      "Firebase Auth",
      "Cloud Firestore",
      "Cloud Functions",
      "Recharts",
      "Zustand",
      "Zod",
    ],
    developmentApproach: [
      "Architected as an npm workspace monorepo separating apps/web, apps/mobile, packages/types, packages/utils, packages/ui, and firebase/functions.",
      "Separated the physical unit (Flat) from the membership boundary (Household) so multiple resident roles stay cleanly scoped.",
      "Bundled demo society seed scripts (npm run seed:preview) so the platform can be evaluated locally before connecting production credentials.",
    ],
    challengesAndLearnings: [
      "Keeping domain types, validation logic, and Firestore helpers synchronized between Next.js web and Expo mobile workspaces.",
      "Designing multi-state onboarding flows (login, register, pending approval, rejected, suspended) across both platforms.",
      "Writing structured Firestore security rules and composite indexes for role-aware society queries.",
    ],
    mockupType: "resolvex",
    repoUrl: "https://github.com/Mohmmadmehdi21/ResolveX",
    demoUrl: "",
    accentColor: "#8B5CF6",
  },
  {
    slug: "expensetracker",
    number: "02",
    title: "EXPENSETRACKER",
    subtitle: "Personal Finance, Budgeting & Export Mobile App",
    category: "Mobile Application | Flutter | Firebase",
    filterGroup: "Mobile Applications",
    tier: "FEATURED",
    status: "Functional Mobile App",
    featured: true,
    timeframe: "Updated August 2026",
    shortDescription:
      "A cross-platform Flutter and Firebase expense management app featuring interactive spending charts, budget tracking, currency handling, receipt scanning, cloud storage, and PDF/Excel report exports.",
    overview:
      "ExpenseTracker provides an end-to-end personal finance workflow built in Flutter and Dart with Firebase Auth, Cloud Firestore, Firebase Storage, and Cloudinary integration. Users can authenticate securely, record expenses, scan receipts, configure budgets, visualize spending trends via fl_chart, switch light/dark themes, and export shareable PDF and Excel financial reports.",
    problemStatement:
      "Tracking day-to-day spending across categories and compiling clean monthly summaries in PDF or spreadsheet format is tedious without a focused, mobile-first tool.",
    objectives: [
      "Deliver authenticated, cloud-synced expense records scoped per user via Firebase Auth and Firestore.",
      "Provide clear spending analytics and monthly budget visibility using fl_chart visualizations.",
      "Generate clean, shareable PDF and Excel (.xlsx) expense reports directly from the device.",
      "Support receipt image capture, multi-currency formatting, profile editing, and light/dark themes.",
    ],
    features: [
      {
        title: "Firebase Auth & User Profiles",
        description:
          "Auth checker gate, login screen, profile viewing/editing, password change, and account settings screens.",
        status: "Implemented",
      },
      {
        title: "Dashboard & Expense Logging",
        description:
          "Structured main navigation, expense entry flow, category tracking, and Cloud Firestore persistence.",
        status: "Implemented",
      },
      {
        title: "Budgeting & Analytics Charts",
        description:
          "Budget management screen paired with visual spending breakdowns rendered with fl_chart.",
        status: "Implemented",
      },
      {
        title: "PDF & Excel Report Exports",
        description:
          "Dedicated ReportService using pdf, printing, excel, path_provider, and share_plus to generate and share statements.",
        status: "Implemented",
      },
      {
        title: "Receipt Image Capture & Currency Service",
        description:
          "Image picker and receipt scan screen alongside persistent currency selection and Cloudinary media support.",
        status: "Implemented",
      },
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Firebase Storage",
      "Provider",
      "fl_chart",
      "PDF & Excel Export",
      "Cloudinary",
    ],
    developmentApproach: [
      "Organized the 19-file lib/ codebase cleanly into screens, services (currency & reporting), and theme controllers.",
      "Connected ReportService directly to authenticated Firestore queries so exported PDF and Excel sheets reflect current user records.",
      "Included light and dark theme controllers for comfortable daily use.",
    ],
    challengesAndLearnings: [
      "Formatting exported Excel spreadsheets and printable PDF layouts cleanly on mobile devices.",
      "Managing asynchronous Firebase Auth state transitions through an explicit auth checker wrapper.",
      "Handling device permissions and temporary file paths safely before invoking share sheets.",
    ],
    mockupType: "expensetracker",
    repoUrl: "https://github.com/Mohmmadmehdi21/ExpenseTracker",
    demoUrl: "",
    accentColor: "#A78BFA",
  },
  {
    slug: "collageapp",
    number: "03",
    title: "COLLAGEAPP",
    subtitle: "Multi-Screen Student Campus Management App",
    category: "Mobile Application | Flutter | Firebase",
    filterGroup: "Mobile Applications",
    tier: "ADDITIONAL",
    status: "Active Student Prototype",
    featured: true,
    timeframe: "Updated September 2025",
    shortDescription:
      "A multi-screen Flutter and Firebase student companion prototype bundling attendance records, academic calendars, timetables, notes & PYQs, library, hostel, leave requests, bulletin boards, and payment QR views.",
    overview:
      "CollageApp brings everyday student utilities into one purple-themed Flutter mobile app backed by Firebase Core, Auth, and Cloud Firestore. Across 19 Dart source files, it explores modules for login/welcome onboarding, dashboard navigation, attendance records, timetables, exam results, notes & previous-year papers (PYQs), hostel and library details, student leave submissions, bulletin notices, feedback, and QR payment screens.",
    problemStatement:
      "Students typically check timetables, notices, attendance, notes, hostel updates, and fee references across separate PDFs, portals, and messaging groups.",
    objectives: [
      "Bring core academic and campus modules together inside a unified Flutter navigation shell.",
      "Wire user authentication and basic cloud data capabilities via Firebase.",
      "Explore practical mobile integrations including Lottie animations, Google Maps, Geolocator, and direct phone calling.",
    ],
    features: [
      {
        title: "Welcome, Login & Dashboard Navigation",
        description:
          "Onboarding flow with Lottie welcome animation leading into a central student dashboard.",
        status: "Implemented",
      },
      {
        title: "Academic Modules",
        description:
          "Dedicated screens for Academic Calendar, Timetable, Attendance Record, Results, and Notes & PYQs.",
        status: "Implemented",
      },
      {
        title: "Campus Utilities",
        description:
          "Screens covering Hostel, Library, Bulletin Board, Student Leave requests, and Feedback.",
        status: "Implemented",
      },
      {
        title: "Payments & QR Screen",
        description:
          "In-app payments screen paired with QR asset presentation and campus utility links.",
        status: "In Progress",
      },
      {
        title: "Documentation & Production Polish",
        description:
          "Repository currently uses the default Flutter README template and would benefit from setup documentation and screenshots.",
        status: "Planned",
      },
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Google Maps Flutter",
      "Geolocator",
      "Lottie",
      "Google Fonts",
    ],
    developmentApproach: [
      "Built screen-by-screen using modular StatefulWidget files inside lib/Screens/ wired from Homepage.dart.",
      "Iterated through multiple commits covering UI navigation, campus modules, and payment page updates.",
    ],
    challengesAndLearnings: [
      "Coordinating navigation across a large set of distinct campus utility screens inside one app.",
      "Integrating third-party Flutter packages (Firebase, Maps, Geolocator, Lottie) consistently.",
      "Recognizing the importance of thorough README documentation and screenshot previews for public repositories.",
    ],
    mockupType: "collageapp",
    repoUrl: "https://github.com/Mohmmadmehdi21/CollageApp",
    demoUrl: "",
    accentColor: "#C4B5FD",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
