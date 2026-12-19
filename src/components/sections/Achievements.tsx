"use client";

import React, { useEffect, useRef } from "react";
import {
  Award,
  Trophy,
  Users,
  Calendar,
  Building2,
  Clock,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  bootcampEntry,
  hackathonEntry,
  leadershipEntry,
} from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { registerGsap, MOTION_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-sih-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: MOTION_EASE.cinematic,
          scrollTrigger: {
            trigger: "[data-sih-timeline]",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-sih-node]",
        { scale: 0.85, opacity: 0, y: 18 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: MOTION_EASE.smooth,
          scrollTrigger: {
            trigger: "[data-sih-timeline]",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[rgba(139,92,246,0.2)] bg-[#0C0C16] py-24 sm:py-32"
    >
      <div
        className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      />
      <div
        className="ambient-orb pointer-events-none absolute right-[-12%] top-1/4 h-[520px] w-[520px] rounded-full opacity-45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="07"
            eyebrow="Recognition & Extracurriculars"
            title="ACHIEVEMENTS & LEADERSHIP."
            description="Verified bootcamp participation, college-level hackathon shortlisting, and student technical leadership—separate from professional employment experience."
          />
          <span className="font-mono-tech self-start rounded-full border border-[#8B5CF6]/35 bg-[#141421] px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C4B5FD] lg:self-auto">
            Academic &amp; Campus Track
          </span>
        </div>

        {/* Top Asymmetric Grid: Certifications & Bootcamps + Leadership & Responsibilities */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* 1. Certifications & Bootcamps — IDE Bootcamp */}
          <ScrollReveal className="lg:col-span-6">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(139,92,246,0.28)] bg-[#10101A]/90 p-7 transition duration-300 hover:border-[#A78BFA]/55 sm:p-9">
              <div
                className="ambient-orb pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-35 transition group-hover:opacity-60"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
                      {bootcampEntry.category}
                    </span>
                  </div>
                  <span className="font-mono-tech rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#C4B5FD]">
                    {bootcampEntry.initiative}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                  {bootcampEntry.program}
                </h3>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#141421]/85 p-4">
                    <div className="flex items-center gap-2 text-[#A78BFA]">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em]">
                        Duration
                      </span>
                    </div>
                    <p className="font-display mt-2 text-lg font-semibold text-white">
                      {bootcampEntry.duration}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#141421]/85 p-4">
                    <div className="flex items-center gap-2 text-[#A78BFA]">
                      <Building2 className="h-3.5 w-3.5" />
                      <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em]">
                        Organized By
                      </span>
                    </div>
                    <p className="font-display mt-2 text-sm font-semibold leading-snug text-white">
                      {bootcampEntry.organizedBy}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                  Initiative: <span className="text-white">{bootcampEntry.initiative}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C4B5FD]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Program
                </span>
              </div>
            </article>
          </ScrollReveal>

          {/* 3. Leadership & Responsibilities — ISTE */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(139,92,246,0.28)] bg-gradient-to-br from-[#141425] via-[#10101D] to-[#0B0B14] p-7 transition duration-300 hover:border-[#C4B5FD]/55 sm:p-9">
              <div
                className="ambient-orb pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full opacity-35 transition group-hover:opacity-60"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C4B5FD]/40 bg-[#8B5CF6]/20 text-[#C4B5FD]">
                      <Users className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
                      {leadershipEntry.category}
                    </span>
                  </div>
                  <span className="font-mono-tech rounded-full bg-[var(--accent-solid)] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white">
                    {leadershipEntry.abbreviation}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                  {leadershipEntry.organization}
                </h3>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-4 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C4B5FD] shadow-[0_0_8px_#C4B5FD]" />
                  <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-white">
                    {leadershipEntry.position}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {leadershipEntry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#141421]/80 px-4 py-3 text-sm text-[#E4E4E7]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-6 border-t border-white/10 pt-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                  Student Organization Role · Non-Employment Leadership
                </p>
              </div>
            </article>
          </ScrollReveal>
        </div>

        {/* 2. Smart India Hackathon (SIH) — Dedicated Dual-Year Timeline Card */}
        <ScrollReveal delay={0.14} className="mt-6">
          <article className="relative overflow-hidden rounded-3xl border border-[#8B5CF6]/40 bg-[#0A0A14] p-7 shadow-[0_0_60px_rgba(139,92,246,0.12)] sm:p-9 lg:p-10">
            <div
              className="ambient-orb pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full opacity-35"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/20 text-[#C4B5FD]">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
                    Hackathon Recognition · {hackathonEntry.level}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold uppercase tracking-[-0.02em] text-white sm:text-3xl">
                    {hackathonEntry.name} ({hackathonEntry.abbreviation})
                  </h3>
                </div>
              </div>

              <span className="font-mono-tech self-start rounded-full border border-[#C4B5FD]/40 bg-[#8B5CF6]/15 px-4 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#C4B5FD] sm:self-center">
                {hackathonEntry.achievement} · {hackathonEntry.level}
              </span>
            </div>

            {/* Dual-Year Progression Timeline (2025 -> 2026) */}
            <div data-sih-timeline className="relative mt-10">
              {/* Connecting line on tablet/desktop */}
              <div
                className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px bg-white/10 md:block"
                aria-hidden="true"
              />
              <div
                data-sih-line
                className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-[2px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#C4B5FD] shadow-[0_0_16px_rgba(139,92,246,0.75)] md:block"
                aria-hidden="true"
              />

              <div className="grid gap-6 md:grid-cols-2">
                {hackathonEntry.years.map((entry) => (
                  <div
                    key={entry.year}
                    data-sih-node
                    className="relative flex flex-col"
                  >
                    <div className="flex items-center gap-3">
                      <span className="relative z-10 inline-flex h-11 items-center gap-2 rounded-full border border-[#C4B5FD]/55 bg-[#141425] px-4 font-mono-tech text-sm font-bold tracking-[0.16em] text-white shadow-[0_0_24px_rgba(139,92,246,0.35)]">
                        <Calendar className="h-3.5 w-3.5 text-[#A78BFA]" />
                        {entry.year}
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                        {entry.level}
                      </span>
                    </div>

                    <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-[#141421]/85 p-5 transition hover:border-[#8B5CF6]/45">
                      <p className="font-display text-lg font-semibold text-white">
                        {entry.title}
                      </p>
                      <p className="mt-2 text-sm text-[#A1A1AA]">{entry.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
