export type ExperienceLevel =
  | "Building"
  | "Working Knowledge"
  | "Exploring"
  | "Learning";

export interface SkillItem {
  name: string;
  level: ExperienceLevel;
  summary: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitTilt: number;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend Development",
    shortLabel: "Frontend",
    description:
      "Building responsive web interfaces and cross-platform mobile applications verified across GitHub repositories and coursework.",
    accent: "#8B5CF6",
    orbitRadius: 2.35,
    orbitSpeed: 0.34,
    orbitTilt: 0.25,
    skills: [
      {
        name: "React.js",
        level: "Building",
        summary: "Component-driven dashboards and web applications including Next.js interfaces in ResolveX.",
      },
      {
        name: "Next.js",
        level: "Building",
        summary: "App Router web apps, TypeScript views, and responsive dashboards (verified in ResolveX).",
      },
      {
        name: "Flutter",
        level: "Building",
        summary: "Cross-platform Dart mobile apps verified in ExpenseTracker and CollageApp.",
      },
      {
        name: "React Native (Expo)",
        level: "Building",
        summary: "Cross-platform mobile client with Expo Router verified in the ResolveX monorepo.",
      },
      {
        name: "HTML5 & CSS3",
        level: "Working Knowledge",
        summary: "Semantic markup, Tailwind CSS layouts, responsive grids, and accessible styling.",
      },
      {
        name: "TypeScript & JavaScript",
        level: "Building",
        summary: "Typed frontend architecture, shared domain models, forms, and interactive state.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend Development",
    shortLabel: "Backend",
    description:
      "Connecting client apps to authentication, cloud functions, security rules, and structured API services.",
    accent: "#A78BFA",
    orbitRadius: 3.05,
    orbitSpeed: -0.26,
    orbitTilt: -0.35,
    skills: [
      {
        name: "Firebase",
        level: "Building",
        summary: "Auth, Storage, security rules, and backend workflows across ResolveX, ExpenseTracker, and CollageApp.",
      },
      {
        name: "Cloud Functions",
        level: "Exploring",
        summary: "Serverless TypeScript notification and escalation handlers inside ResolveX.",
      },
      {
        name: "Supabase",
        level: "Working Knowledge",
        summary: "Backend services, auth, and PostgreSQL Row Level Security (listed in resume).",
      },
      {
        name: "REST APIs",
        level: "Working Knowledge",
        summary: "Consuming and structuring JSON HTTP endpoints across web and mobile clients.",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    shortLabel: "Databases",
    description:
      "Modeling document collections, relational tables, indexes, and role-based access rules.",
    accent: "#C4B5FD",
    orbitRadius: 3.65,
    orbitSpeed: 0.22,
    orbitTilt: 0.52,
    skills: [
      {
        name: "Cloud Firestore",
        level: "Building",
        summary: "Real-time NoSQL document modeling, rules, and indexes across ResolveX, ExpenseTracker, and CollageApp.",
      },
      {
        name: "PostgreSQL",
        level: "Working Knowledge",
        summary: "Relational database modeling and SQL fundamentals used with Supabase.",
      },
      {
        name: "MongoDB",
        level: "Learning",
        summary: "Document storage concepts and schema flexibility (listed in resume).",
      },
    ],
  },
  {
    id: "languages",
    label: "Programming Languages",
    shortLabel: "Languages",
    description:
      "Core programming languages used across web applications, mobile builds, and computer science coursework.",
    accent: "#7C3AED",
    orbitRadius: 4.18,
    orbitSpeed: -0.18,
    orbitTilt: -0.46,
    skills: [
      {
        name: "Dart",
        level: "Building",
        summary: "Primary language for Flutter mobile applications verified in ExpenseTracker and CollageApp.",
      },
      {
        name: "TypeScript",
        level: "Building",
        summary: "Full-stack monorepo typing across Next.js, Expo, and Cloud Functions in ResolveX.",
      },
      {
        name: "JavaScript",
        level: "Working Knowledge",
        summary: "Web interactivity, React UI logic, and full-stack tooling.",
      },
      {
        name: "Java",
        level: "Working Knowledge",
        summary: "Object-oriented programming fundamentals and core data structures.",
      },
      {
        name: "Python",
        level: "Working Knowledge",
        summary: "General-purpose scripting, problem solving, and foundational software concepts.",
      },
    ],
  },
  {
    id: "tools",
    label: "Development Tools",
    shortLabel: "Tools",
    description:
      "Daily tools for version control, mobile emulation, interface design, and collaborative software delivery.",
    accent: "#9333EA",
    orbitRadius: 4.65,
    orbitSpeed: 0.16,
    orbitTilt: 0.68,
    skills: [
      {
        name: "Git",
        level: "Working Knowledge",
        summary: "Branching, commit history tracking, and iterative source management.",
      },
      {
        name: "GitHub",
        level: "Working Knowledge",
        summary: "Repository hosting, project organization, and publishing public builds.",
      },
      {
        name: "Visual Studio Code",
        level: "Working Knowledge",
        summary: "Primary editor for TypeScript, React, Next.js, and Flutter development.",
      },
      {
        name: "Android Studio",
        level: "Working Knowledge",
        summary: "Android SDK tooling, device emulators, and Flutter app debugging.",
      },
      {
        name: "Figma",
        level: "Working Knowledge",
        summary: "UI wireframing, screen planning, and responsive layout design.",
      },
      {
        name: "Canva",
        level: "Working Knowledge",
        summary: "Presentation visuals, documentation assets, and graphic layouts.",
      },
    ],
  },
];
