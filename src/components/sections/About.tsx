"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FileText, GraduationCap, MapPin, ArrowUpRight, UserRound } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { scrollToSection } from "@/lib/utils";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#10101A] py-24 sm:py-32"
    >
      <div
        className="ambient-orb pointer-events-none absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full opacity-45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Replaceable Portrait Frame (no fabricated human portrait) */}
          <ScrollReveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              {/* Orbital lighting ring */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-full border border-[#8B5CF6]/30 shadow-[0_0_60px_rgba(139,92,246,0.22)]"
                aria-hidden="true"
              />
              <div
                className="animate-slow-spin pointer-events-none absolute -inset-7 rounded-full border border-dashed border-[#A78BFA]/20"
                aria-hidden="true"
              />

              <div
                className={`relative aspect-square w-full overflow-hidden rounded-[2rem] border border-[#8B5CF6]/45 bg-[#080810] p-6 flex flex-col ${
                  profile.hasProfileImage ? "justify-end" : "justify-between"
                }`}
              >
                {profile.hasProfileImage ? (
                  <>
                    <Image
                      src={profile.profileImage}
                      alt={`${profile.fullName} — Full Stack Developer`}
                      fill
                      sizes="(max-width: 640px) 100vw, 384px"
                      quality={82}
                      loading="lazy"
                      className="object-cover object-top"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080810]/92 via-[#080810]/45 to-transparent"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    <div
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(139,92,246,0.28)_0%,rgba(8,8,16,0.96)_68%)]"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C4B5FD]">
                        ID // {profile.monogram}
                      </span>
                      <span className="font-mono-tech rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-[#C4B5FD]">
                        Photo Slot
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#C4B5FD]/45 bg-[#141421]/85 shadow-[0_0_45px_rgba(139,92,246,0.35)]">
                        <UserRound className="h-12 w-12 text-[#C4B5FD]/80" strokeWidth={1.3} />
                      </div>
                      <p className="font-display mt-5 text-2xl font-bold uppercase tracking-[0.06em] text-white">
                        {profile.fullName}
                      </p>
                      <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
                        Full Stack · Software
                      </p>
                      <p className="mt-4 max-w-[210px] text-[11px] leading-relaxed text-[#A1A1AA]">
                        Drop your photo at{" "}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#C4B5FD]">
                          public/images/profile.jpg
                        </code>
                      </p>
                    </div>
                  </>
                )}

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#D4D4D8]">
                    <MapPin className="h-3.5 w-3.5 text-[#A78BFA]" />
                    {profile.location}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A78BFA]">
                    B.Tech CSE
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Story, Education & Credentials */}
          <div className="lg:col-span-7">
            <SectionHeading
              index="03"
              eyebrow={profile.aboutSubheading}
              title={profile.aboutHeading}
            />

            <ScrollReveal delay={0.12} className="mt-8 space-y-4 text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "font-display text-xl font-semibold text-white sm:text-2xl" : "text-[#A1A1AA]"}
                >
                  {paragraph}
                </p>
              ))}
            </ScrollReveal>

            {/* Academic & Verified Credentials strip from resume */}
            <ScrollReveal delay={0.2} className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#141421]/80 p-5">
                <div className="flex items-center gap-2 text-[#A78BFA]">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]">
                    Education
                  </span>
                </div>
                <p className="font-display mt-2.5 text-base font-semibold text-white">
                  {profile.education.degree}
                </p>
                <p className="mt-1 text-xs text-[#D4D4D8]">{profile.education.field}</p>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">{profile.education.institution}</p>
                <p className="font-mono-tech mt-2 text-[10px] uppercase tracking-wider text-[#A78BFA]">
                  {profile.education.period}
                </p>
              </div>

              <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#141421]/80 p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  Certifications &amp; Bootcamps
                </p>
                <ul className="mt-2.5 space-y-2.5">
                  {profile.credentials.map((cred) => (
                    <li key={cred.id} className="text-xs leading-snug">
                      <p className="font-medium text-white">{cred.title}</p>
                      <p className="font-mono-tech mt-0.5 text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        {cred.date}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.28} className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Button onClick={() => scrollToSection("skills")}>
                  Explore Tech Stack
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </MagneticButton>
              <Link
                href={profile.hasResumePdf ? profile.resumePdfUrl : "/resume"}
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[rgba(139,92,246,0.4)] bg-[#141421] px-6 py-3 text-xs uppercase tracking-[0.16em] text-white transition hover:border-[#C4B5FD] hover:bg-[#8B5CF6]/15"
              >
                <FileText className="h-4 w-4 text-[#A78BFA]" />
                {profile.hasResumePdf ? "Download Resume" : "View / Print Resume"}
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
