import { profile } from "./profile";

export interface SocialLink {
  id: "github" | "linkedin" | "email" | "resume";
  label: string;
  href: string;
  isPlaceholder: boolean;
  helperText?: string;
}

export const socialConfig = {
  githubUrl: "https://github.com/Mohmmadmehdi21",
  linkedinUrl: "https://www.linkedin.com/in/mohdmehdi21",
  email: profile.email,
  resumePageUrl: "/resume",
};

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: socialConfig.githubUrl,
    isPlaceholder: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: socialConfig.linkedinUrl,
    isPlaceholder: false,
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${socialConfig.email}`,
    isPlaceholder: false,
  },
  {
    id: "resume",
    label: "Resume",
    href: profile.hasResumePdf ? profile.resumePdfUrl : socialConfig.resumePageUrl,
    isPlaceholder: false,
  },
];

export const navItems = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Achievements", href: "/#achievements", sectionId: "achievements" },
  { label: "Journey", href: "/#journey", sectionId: "journey" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;
