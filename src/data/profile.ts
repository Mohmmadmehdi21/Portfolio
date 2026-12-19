export interface EducationInfo {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  cgpa?: string;
  showCgpa: boolean;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  highlights: string[];
  verifyUrl: string;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  monogram: string;
  roleLine: string;
  roles: string[];
  brandStatement: string;
  heroTagline: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroDescription: string;
  aboutHeading: string;
  aboutSubheading: string;
  aboutParagraphs: string[];
  philosophyQuote: string;
  philosophyLines: string[];
  location: string;
  email: string;
  phone: string;
  showPhonePublicly: boolean;
  /**
   * Drop your real photograph at `public/images/profile.jpg`
   * and set `hasProfileImage: true` to replace the portrait frame.
   */
  profileImage: string;
  hasProfileImage: boolean;
  /**
   * Drop your PDF resume at `public/resume/MOHD_MEHDI_Resume.pdf`
   * and set `hasResumePdf: true` to enable direct PDF downloads.
   */
  resumePdfUrl: string;
  hasResumePdf: boolean;
  languages: string[];
  education: EducationInfo;
  credentials: CredentialItem[];
  footerNote: string;
}

export const profile: ProfileData = {
  fullName: "MOHD MEHDI",
  shortName: "MOHD MEHDI",
  monogram: "MM",
  roleLine: "Full Stack Developer | Software Developer",
  roles: ["FULL STACK DEVELOPER", "SOFTWARE DEVELOPER", "APPLICATION BUILDER"],
  brandStatement: "BUILDING THE FUTURE, ONE IDEA AT A TIME.",
  heroTagline: "BUILDING DIGITAL EXPERIENCES.",
  heroHeadlineLine1: "BUILDING DIGITAL",
  heroHeadlineLine2: "EXPERIENCES.",
  heroDescription:
    "I design and develop practical digital solutions through modern web technologies, application development and thoughtful engineering.",
  aboutHeading: "BEYOND THE CODE.",
  aboutSubheading: "WHO AM I?",
  aboutParagraphs: [
    "Hello, I'm Mohd Mehdi.",
    "I am a Computer Science Engineering student and aspiring Full Stack Developer passionate about building practical software applications and digital solutions.",
    "I enjoy working across frontend development, backend services, database management and application development.",
    "Through my projects, I continuously explore technologies, improve my development skills and turn ideas into functional applications.",
    "I believe in learning by building and creating software that solves real-world problems.",
  ],
  philosophyQuote:
    "Don't just use technology. Understand it, experiment with it, and build something meaningful with it.",
  philosophyLines: [
    "Think beyond conventional solutions.",
    "Learn by building.",
    "Write clean, maintainable software.",
    "Focus on practical implementation.",
    "Turn complex ideas into usable products.",
  ],
  location: "Lucknow, India",
  email: "mohmmadmehdi44@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  showPhonePublicly: false,
  profileImage: "/images/profile.jpg",
  hasProfileImage: true,
  resumePdfUrl: "/resume/MOHD_MEHDI_Resume.pdf",
  hasResumePdf: false,
  languages: ["Hindi", "English"],
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science Engineering",
    institution: "APJ Abdul Kalam Technical University",
    location: "Lucknow, India",
    period: "September 2024 — Present",
    status: "Currently Pursuing",
    cgpa: "5.56",
    showCgpa: false,
  },
  credentials: [
    {
      id: "aws-cloud-foundations",
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "AWS Academy / AWS Training and Certification",
      date: "June 2026",
      highlights: [
        "Completed foundational cloud computing and AWS architecture training.",
        "Explored core AWS services: compute, storage, networking, and databases.",
        "Learned AWS pricing models, billing, and cloud support fundamentals.",
      ],
      verifyUrl: "",
    },
    {
      id: "ignite-bootcamp",
      title: "Ignite Bootcamp – Idea to Plan",
      issuer: "Entrepreneurship & Innovation Program",
      date: "April 2026",
      highlights: [
        "Completed entrepreneurship training focused on ideation and validation.",
        "Practiced prototyping, product development, and business modeling.",
        "Explored fundamentals of financial planning and resource management.",
      ],
      verifyUrl: "",
    },
  ],
  footerNote: "Designed with curiosity. Built with engineering.",
};
