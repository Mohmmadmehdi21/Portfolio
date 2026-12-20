import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { socialConfig } from "@/data/social";
import { getSiteUrl } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#080810",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MOHD MEHDI | Full Stack Developer & Software Developer",
    template: "%s | MOHD MEHDI",
  },
  description:
    "Explore MOHD MEHDI's personal portfolio featuring full-stack web development, mobile applications, databases, and GitHub-verified software engineering projects.",
  keywords: [
    "MOHD MEHDI",
    "Full Stack Developer",
    "Software Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Flutter",
    "Firebase",
    "Supabase",
    "PostgreSQL",
    "ResolveX",
    "ExpenseTracker",
    "Lucknow Developer",
  ],
  authors: [{ name: "MOHD MEHDI" }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "MOHD MEHDI | Full Stack Developer & Software Developer",
    description:
      "Immersive personal portfolio representing MOHD MEHDI — Full Stack Developer and Software Developer building practical web and mobile applications.",
    siteName: "MOHD MEHDI Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MOHD MEHDI — Building Digital Experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MOHD MEHDI | Full Stack Developer & Software Developer",
    description:
      "Full-stack web development, cross-platform mobile apps, and software engineering projects by MOHD MEHDI.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    description: profile.heroDescription,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    sameAs: [socialConfig.githubUrl, socialConfig.linkedinUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lucknow",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    knowsAbout: [
      "Full Stack Development",
      "Software Development",
      "React.js",
      "Next.js",
      "TypeScript",
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Firestore",
      "Supabase",
      "PostgreSQL",
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen bg-[#080810] text-white antialiased">
        <a
          href="#main-content"
          className="skip-link rounded-lg bg-white px-4 py-3 text-sm font-semibold text-[#080810] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="noise-overlay" aria-hidden="true" />
        <div className="no-print">
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
        </div>
        <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">{children}</main>
        <div className="no-print">
          <Footer />
        </div>
      </body>
    </html>
  );
}
