export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface BeyondCodingItem {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: "code" | "sparkles" | "book" | "compass" | "gamepad" | "rocket";
  image?: string;
}

export interface ExploringTopic {
  id: string;
  title: string;
  label: string;
  description: string;
  index: string;
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "fundamentals",
    phase: "STAGE 01",
    title: "Programming Fundamentals",
    subtitle: "Logic, syntax & problem solving",
    description:
      "Built core programming foundations in Java, Python, and JavaScript—learning how clean code structures data and solves practical problems step by step.",
    tags: ["Java", "Python", "JavaScript", "Problem Solving"],
  },
  {
    id: "btech-start",
    phase: "STAGE 02 · SEP 2024",
    title: "B.Tech in Computer Science Engineering",
    subtitle: "APJ Abdul Kalam Technical University · Lucknow",
    description:
      "Started pursuing a Bachelor of Technology in Computer Science Engineering, pairing academic fundamentals with real-world web and mobile application builds.",
    tags: ["B.Tech CSE", "Foundations", "Lucknow"],
  },
  {
    id: "campus-mobile",
    phase: "STAGE 03 · 2025",
    title: "Multi-Screen Mobile App Development",
    subtitle: "CollageApp (Flutter & Firebase)",
    description:
      "Developed multi-screen Flutter interfaces backed by Firebase, exploring campus utility workflows including attendance, calendars, timetables, notes, and payments.",
    tags: ["Flutter", "Dart", "Firebase", "CollageApp"],
  },
  {
    id: "certifications-bootcamps",
    phase: "STAGE 04 · 2026",
    title: "Cloud & Product Foundations",
    subtitle: "Ignite Bootcamp & AWS Academy",
    description:
      "Completed Ignite Bootcamp – Idea to Plan (April 2026) and AWS Academy Graduate – Cloud Foundations (June 2026), strengthening product planning and cloud architecture knowledge.",
    tags: ["AWS Academy", "Cloud Foundations", "Product Planning"],
  },
  {
    id: "expense-tracker",
    phase: "STAGE 05 · AUG 2026",
    title: "Full Mobile Utility & Reporting",
    subtitle: "ExpenseTracker (Flutter, Firebase, PDF/Excel)",
    description:
      "Built ExpenseTracker with authenticated Cloud Firestore persistence, budgeting charts, receipt scanning, multi-currency settings, and shareable PDF/Excel reports.",
    tags: ["ExpenseTracker", "fl_chart", "PDF/Excel", "Firestore"],
  },
  {
    id: "resolvex",
    phase: "STAGE 06 · NOV 2026",
    title: "Full-Stack Monorepo Engineering",
    subtitle: "ResolveX (Next.js, Expo, Firebase Functions)",
    description:
      "Engineered a multi-platform society management monorepo uniting a Next.js web dashboard, Expo React Native mobile app, shared TypeScript packages, and Firebase backend services.",
    tags: ["ResolveX", "Next.js", "TypeScript", "React Native"],
  },
  {
    id: "ongoing",
    phase: "NOW & NEXT",
    title: "Growing as a Full Stack Developer",
    subtitle: "Building reliable, well-documented software",
    description:
      "Focused on deepening full-stack architecture, database modeling, testing discipline, and shipping maintainable web and mobile applications.",
    tags: ["Full-Stack", "Databases", "System Design"],
  },
];

export const beyondCodingItems: BeyondCodingItem[] = [
  {
    id: "tech-communities",
    category: "Community",
    title: "Tech Communities & Hackathons",
    description:
      "Participating in developer communities, collaborating on software ideas, and learning from fellow builders during hackathons.",
    icon: "code",
  },
  {
    id: "interface-craft",
    category: "Visual Design",
    title: "Interfaces & Prototyping",
    description:
      "Exploring modern web layouts, Figma wireframes, smooth motion, and accessible dark-mode UI systems.",
    icon: "sparkles",
  },
  {
    id: "learning",
    category: "Continuous Learning",
    title: "Watching & Reading Tech Content",
    description:
      "Following software engineering breakdowns, full-stack architecture tutorials, and cloud fundamentals.",
    icon: "book",
  },
  {
    id: "gaming",
    category: "Interests",
    title: "Gaming",
    description:
      "Enjoying interactive worlds, competitive pacing, and well-crafted user experiences outside development hours.",
    icon: "gamepad",
  },
  {
    id: "product-thinking",
    category: "Problem Solving",
    title: "Turning Ideas into Software",
    description:
      "Breaking everyday problems into structured features, data models, and simple user workflows.",
    icon: "compass",
  },
  {
    id: "future-slot",
    category: "Editable Slot",
    title: "Personal Gallery Placeholder",
    description:
      "Explore my workspace, memorable moments, technical presentations and personal photography.",
    icon: "rocket",
  },
];

export const exploringTopics: ExploringTopic[] = [
  {
    id: "fullstack",
    index: "01",
    label: "WEB & MOBILE",
    title: "Full-Stack Architecture",
    description:
      "Connecting Next.js web dashboards and cross-platform mobile apps cleanly through shared TypeScript packages.",
  },
  {
    id: "backend",
    index: "02",
    label: "SERVICES",
    title: "Backend & API Design",
    description:
      "Designing structured REST endpoints, authentication boundaries, validation schemas, and serverless cloud functions.",
  },
  {
    id: "databases",
    index: "03",
    label: "DATA LAYER",
    title: "Relational & NoSQL Modeling",
    description:
      "Deepening PostgreSQL schema design, Firestore indexing, security rules, and Row Level Security practices.",
  },
  {
    id: "cloud",
    index: "04",
    label: "INFRASTRUCTURE",
    title: "Cloud Foundations",
    description:
      "Applying AWS Cloud Foundations concepts to hosting, storage, deployment pipelines, and environment security.",
  },
  {
    id: "testing",
    index: "05",
    label: "RELIABILITY",
    title: "Testing & Code Quality",
    description:
      "Improving automated checks, linting, strict TypeScript discipline, and clean repository documentation.",
  },
  {
    id: "performance",
    index: "06",
    label: "OPTIMIZATION",
    title: "Web & App Performance",
    description:
      "Optimizing rendering efficiency, asset loading, responsive mobile usability, and bundle size.",
  },
  {
    id: "ux",
    index: "07",
    label: "CRAFT",
    title: "Thoughtful UI Engineering",
    description:
      "Delivering crisp typography, intentional motion, accessibility, and responsive design across every viewport.",
  },
  {
    id: "product",
    index: "08",
    label: "DELIVERY",
    title: "End-to-End Product Building",
    description:
      "Taking real problems from wireframe and schema design to deployed, maintainable digital applications.",
  },
];
