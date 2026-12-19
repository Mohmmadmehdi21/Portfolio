export interface BootcampEntry {
  id: string;
  program: string;
  duration: string;
  organizedBy: string;
  initiative: string;
  category: "Certifications & Bootcamps";
  /** Optional certificate image path under public/certificates/ */
  certificateImage?: string;
}

export interface HackathonYearEntry {
  year: string;
  title: string;
  level: string;
  note: string;
}

export interface HackathonEntry {
  id: string;
  name: string;
  abbreviation: string;
  achievement: string;
  level: string;
  years: HackathonYearEntry[];
}

export interface LeadershipEntry {
  id: string;
  organization: string;
  abbreviation: string;
  position: string;
  category: "Leadership & Responsibilities";
  highlights: string[];
}

export const bootcampEntry: BootcampEntry = {
  id: "ide-bootcamp",
  program: "Innovation, Design & Entrepreneurship (IDE) Bootcamp",
  duration: "5 Days",
  organizedBy: "Maharaja Agrasen University",
  initiative: "AICTE",
  category: "Certifications & Bootcamps",
};

export const hackathonEntry: HackathonEntry = {
  id: "smart-india-hackathon",
  name: "Smart India Hackathon",
  abbreviation: "SIH",
  achievement: "Shortlisted",
  level: "College Level",
  years: [
    {
      year: "2025",
      title: "Shortlisted — Smart India Hackathon (SIH)",
      level: "College Level",
      note: "Selected at college-level internal screening.",
    },
    {
      year: "2026",
      title: "Shortlisted — Smart India Hackathon (SIH)",
      level: "College Level",
      note: "Continued participation and shortlisted again at college level.",
    },
  ],
};

export const leadershipEntry: LeadershipEntry = {
  id: "iste-leadership",
  organization: "Indian Society for Technical Education (ISTE)",
  abbreviation: "ISTE",
  position: "Core Member & Technical Head",
  category: "Leadership & Responsibilities",
  highlights: [
    "Technical leadership",
    "Core team involvement",
    "Technical activities and coordination",
  ],
};
