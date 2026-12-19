import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { PersonalGalleryClient } from "@/components/gallery/PersonalGalleryClient";

export const metadata: Metadata = {
  title: "My Personal Gallery",
  description:
    "A collection of moments, experiences and things that define MOHD MEHDI beyond the screen — workspace, team & community, and technical presentations.",
  openGraph: {
    title: "My Personal Gallery | MOHD MEHDI",
    description:
      "A collection of moments, experiences and things that define me beyond the screen.",
    images: ["/images/gallery/workspace-desk.webp"],
  },
};

export default function PersonalGalleryPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080810] pt-28 pb-24">
      <div
        className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      />
      <div
        className="ambient-orb pointer-events-none absolute -top-24 right-[-10%] h-[540px] w-[540px] rounded-full opacity-55"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Link
          href="/#beyond"
          className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#141421]/90 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#C4B5FD] transition hover:border-[#C4B5FD] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <header className="mt-10 max-w-3xl">
          <div className="font-mono-tech mb-4 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#A78BFA]">
            <span className="inline-block h-px w-8 bg-[#8B5CF6]/70" aria-hidden="true" />
            <span>Personal Photography &amp; Moments</span>
          </div>
          <h1 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            MY PERSONAL <span className="text-accent-gradient">GALLERY</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            A collection of moments, experiences and things that define me beyond the screen.
          </p>
        </header>

        <PersonalGalleryClient />
      </div>
    </div>
  );
}
