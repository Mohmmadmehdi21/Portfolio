"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  Sparkles,
  BookOpen,
  Compass,
  Gamepad2,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { beyondCodingItems, type BeyondCodingItem } from "@/data/journey";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const iconMap: Record<BeyondCodingItem["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  sparkles: Sparkles,
  book: BookOpen,
  compass: Compass,
  gamepad: Gamepad2,
  rocket: Rocket,
};

export function BeyondCoding() {
  return (
    <section
      id="beyond"
      className="relative overflow-hidden bg-[#080810] py-24 sm:py-32"
    >
      {/* Atmospheric generated backdrop (lazy-loaded & converted to AVIF/WebP via next/image) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/beyond-backdrop.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={75}
          loading="lazy"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080810] via-[#080810]/70 to-[#080810]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="09"
          eyebrow="Beyond Coding"
          title="LIFE BEYOND THE SCREEN."
          description="What fuels curiosity outside writing code—configured in src/data/journey.ts so you can add personal photography or stories anytime."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {beyondCodingItems.map((item, idx) => {
            const Icon = iconMap[item.icon];
            const isGalleryCard = item.id === "future-slot";
            const cardInner = (
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(139,92,246,0.22)] bg-[#10101A]/75 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-[#A78BFA]/55 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD] transition group-hover:bg-[var(--accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="font-mono-tech mt-6 text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                    {item.category}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
                {isGalleryCard ? (
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono-tech inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C4B5FD] transition group-hover:text-white">
                      Explore Gallery
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                ) : null}
              </article>
            );

            return (
              <ScrollReveal key={item.id} delay={idx * 0.05} className="h-full">
                {isGalleryCard ? (
                  <Link
                    href="/personal-gallery"
                    className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080810]"
                    aria-label="Explore My Personal Gallery"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  cardInner
                )}
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.18} className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#10101A]/70 px-6 py-4 backdrop-blur-md">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
            Languages Spoken
          </span>
          <div className="flex flex-wrap gap-2">
            {profile.languages.map((lang) => (
              <span
                key={lang}
                className="font-mono-tech rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white"
              >
                {lang}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
