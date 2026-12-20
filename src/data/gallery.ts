export type GalleryCategoryId =
  | "my-workspace"
  | "team-community"
  | "technical-presentations"
  | "workshop-knowledge-sharing";

export type GallerySubgroup = "online" | "offline";

export interface GalleryCategoryMeta {
  label: string;
  value: string;
}

export interface GalleryCategory {
  id: GalleryCategoryId;
  index: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description: string;
  meta?: GalleryCategoryMeta[];
  subgroups?: {
    id: GallerySubgroup;
    title: string;
    description: string;
  }[];
}

export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  category: GalleryCategoryId;
  subgroup?: GallerySubgroup;
  order: number;
  date?: string;
  alt: string;
}

export const galleryCategories: GalleryCategory[] = [
  {
    id: "my-workspace",
    index: "01",
    title: "My Workspace",
    description: "Where ideas turn into code.",
  },
  {
    id: "team-community",
    index: "02",
    title: "Team & Community",
    description: "Learning, collaborating and growing together.",
  },
  {
    id: "technical-presentations",
    index: "03",
    title: "Technical Presentations",
    description: "Turning ideas into technical solutions.",
  },
  {
    id: "workshop-knowledge-sharing",
    index: "04",
    eyebrow: "Workshop & Knowledge Sharing",
    title: "Flutter Development Workshop",
    subtitle: "Sharing knowledge, building skills and learning together.",
    description:
      "Conducted a 15-hour Flutter Development Workshop for college students through online and offline sessions, introducing students to practical Flutter development and hands-on application building.",
    meta: [
      { label: "Duration", value: "15 Hours" },
      { label: "Mode", value: "Online & Offline" },
      { label: "Audience", value: "College Students" },
    ],
    subgroups: [
      {
        id: "online",
        title: "Online Sessions",
        description:
          "Virtual Google Meet teaching sessions, live Flutter development demonstrations, and interactive student engagement.",
      },
      {
        id: "offline",
        title: "Offline Sessions",
        description:
          "In-person classroom lectures, lab demonstrations, and hands-on troubleshooting with college students.",
      },
    ],
  },
];

/**
 * Add new photos by placing them inside `public/images/gallery/`
 * and appending an entry here — the `/personal-gallery` page updates automatically.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "workspace-desk",
    src: "/images/gallery/workspace-desk.webp",
    width: 1600,
    height: 1200,
    title: "Desk Setup",
    caption: "Laptop, mechanical keyboard with purple RGB backlighting, mouse, and daily study essentials.",
    category: "my-workspace",
    order: 1,
    alt: "MOHD MEHDI desk workspace with laptop, purple backlit mechanical keyboard, mouse, glasses, and books",
  },
  {
    id: "workspace-night",
    src: "/images/gallery/workspace-night.webp",
    width: 1600,
    height: 1200,
    title: "Late-Night Coding Atmosphere",
    caption: "Purple RGB keyboard glow and ambient lighting during focused evening sessions.",
    category: "my-workspace",
    order: 2,
    alt: "Night view of MOHD MEHDI laptop and glowing purple RGB mechanical keyboard and mouse",
  },
  {
    id: "team-community-group",
    src: "/images/gallery/team-community.webp",
    width: 2000,
    height: 1500,
    title: "College Team & Peers",
    caption: "Collaborating alongside peers wearing ABESIT black polo shirts.",
    category: "team-community",
    order: 3,
    alt: "Group photograph of students wearing ABESIT black polo shirts standing together in a college corridor",
  },
  {
    id: "presentation-architecture",
    src: "/images/gallery/presentation-architecture.jpg",
    width: 1448,
    height: 1086,
    title: "System Architecture Walkthrough",
    caption: "Explaining application layers, backend services, and cloud database structure on the classroom display.",
    category: "technical-presentations",
    order: 4,
    alt: "Classroom technical presentation showing MOHD MEHDI explaining a system architecture diagram on a large display",
  },
  {
    id: "presentation-discussion",
    src: "/images/gallery/presentation-discussion.jpg",
    width: 1448,
    height: 1086,
    title: "Technical Discussion & Problem Framing",
    caption: "Presenting current challenges and proposed technical direction with teammates.",
    category: "technical-presentations",
    order: 5,
    alt: "Classroom technical presentation discussion next to a smart display outlining current challenges",
  },

  // 04 — Flutter Development Workshop (Online Sessions — participant names & meeting IDs obscured)
  {
    id: "workshop-online-flutter-demo",
    src: "/images/gallery/workshop/online-flutter-demo.jpg",
    width: 1600,
    height: 671,
    title: "Live Flutter Application Demonstration",
    caption: "Walking students through Dart code and a running Registration Form app during an online session.",
    category: "workshop-knowledge-sharing",
    subgroup: "online",
    order: 6,
    alt: "MOHD MEHDI presenting a live Flutter workshop project and running Registration Form app over Google Meet with participant identifiers obscured",
  },
  {
    id: "workshop-online-meet-chat",
    src: "/images/gallery/workshop/online-meet-chat.jpg",
    width: 1366,
    height: 642,
    title: "Online Interaction & Chat Engagement",
    caption: "Coordinating an interactive break activity with participating students over Google Meet chat.",
    category: "workshop-knowledge-sharing",
    subgroup: "online",
    order: 7,
    alt: "Online Google Meet workshop session with in-call messages and participant names obscured for privacy",
  },
  {
    id: "workshop-online-meet-session",
    src: "/images/gallery/workshop/online-meet-session.jpg",
    width: 1366,
    height: 642,
    title: "Virtual Workshop Classroom",
    caption: "Hosting participating college students in an online workshop session (participant details obscured).",
    category: "workshop-knowledge-sharing",
    subgroup: "online",
    order: 8,
    alt: "Google Meet participant grid during the online Flutter workshop with names and meeting code obscured",
  },
  {
    id: "workshop-online-interactive-quiz",
    src: "/images/gallery/workshop/online-interactive-quiz.jpg",
    width: 1366,
    height: 768,
    title: "Interactive Quiz Activity",
    caption: "Running an interactive Blooket session to keep online learners engaged between coding segments.",
    category: "workshop-knowledge-sharing",
    subgroup: "online",
    order: 9,
    alt: "Interactive Blooket quiz game shared during the online workshop session with participant names obscured",
  },
  {
    id: "workshop-online-quiz-standings",
    src: "/images/gallery/workshop/online-quiz-standings.jpg",
    width: 1366,
    height: 768,
    title: "Session Activity Wrap-Up",
    caption: "Wrapping up the interactive online quiz round with participating students.",
    category: "workshop-knowledge-sharing",
    subgroup: "online",
    order: 10,
    alt: "Blooket final standings screen shared over Google Meet with participant names and meeting code obscured",
  },

  // 04 — Flutter Development Workshop (Offline Sessions)
  {
    id: "workshop-offline-lab-demo",
    src: "/images/gallery/workshop/offline-lab-demo.jpg",
    width: 1600,
    height: 900,
    title: "Practical Lab Demonstration",
    caption: "Guiding students in the computer lab while running Flutter code on the instructor laptop.",
    category: "workshop-knowledge-sharing",
    subgroup: "offline",
    order: 11,
    alt: "MOHD MEHDI conducting an offline Flutter lab demonstration with a laptop displaying code and students attending",
  },
  {
    id: "workshop-offline-hands-on-guidance",
    src: "/images/gallery/workshop/offline-hands-on-guidance.jpg",
    width: 1600,
    height: 1200,
    title: "One-on-One Student Guidance",
    caption: "Stepping over to lab desks to help students debug and follow along during hands-on practice.",
    category: "workshop-knowledge-sharing",
    subgroup: "offline",
    order: 12,
    alt: "MOHD MEHDI assisting college students directly at their computer lab desks during the offline workshop",
  },
  {
    id: "workshop-offline-classroom-lecture",
    src: "/images/gallery/workshop/offline-classroom-lecture.jpg",
    width: 1600,
    height: 900,
    title: "In-Person Classroom Session",
    caption: "Explaining Flutter concepts at the podium to students seated across the computer lab.",
    category: "workshop-knowledge-sharing",
    subgroup: "offline",
    order: 13,
    alt: "Wide view of MOHD MEHDI teaching an offline workshop session from the classroom podium",
  },
  {
    id: "workshop-offline-setup-walkthrough",
    src: "/images/gallery/workshop/offline-setup-walkthrough.jpg",
    width: 1600,
    height: 900,
    title: "Environment Setup Walkthrough",
    caption: "Demonstrating Flutter CLI setup on the classroom projection wall while students follow on their laptops.",
    category: "workshop-knowledge-sharing",
    subgroup: "offline",
    order: 14,
    alt: "Back-of-room view of students following a projected Flutter setup walkthrough during the offline workshop",
  },
  {
    id: "workshop-offline-interactive-teaching",
    src: "/images/gallery/workshop/offline-interactive-teaching.jpg",
    width: 1600,
    height: 900,
    title: "Interactive Discussion & Q&A",
    caption: "Addressing student questions and discussing practical application building in the classroom.",
    category: "workshop-knowledge-sharing",
    subgroup: "offline",
    order: 15,
    alt: "Classroom teaching moment with MOHD MEHDI speaking to seated college students during the offline Flutter workshop",
  },
];

export function getSortedGalleryItems(categoryId?: GalleryCategoryId): GalleryItem[] {
  const filtered = categoryId
    ? galleryItems.filter((item) => item.category === categoryId)
    : galleryItems;
  return [...filtered].sort((a, b) => a.order - b.order);
}
