"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { skillCategories, type ExperienceLevel } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const TechEcosystem = dynamic(
  () => import("@/components/3d/TechEcosystem").then((mod) => mod.TechEcosystem),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/5" />
      </div>
    ),
  }
);

const levelStyle: Record<ExperienceLevel, string> = {
  Building: "border-[#8B5CF6]/55 bg-[#8B5CF6]/20 text-[#C4B5FD]",
  "Working Knowledge": "border-[#A78BFA]/35 bg-[#A78BFA]/10 text-[#E4E4E7]",
  Exploring: "border-white/20 bg-white/5 text-[#C4B5FD]",
  Learning: "border-white/15 bg-white/[0.03] text-[#A1A1AA]",
};

export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const activeCategory =
    skillCategories.find((cat) => cat.id === activeId) ?? skillCategories[0];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0C0C16] py-24 sm:py-32"
    >
      <div
        className="ambient-orb pointer-events-none absolute right-[-12%] top-1/3 h-[540px] w-[540px] rounded-full opacity-45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="Technology Ecosystem"
          title="MY TECH STACK."
          description="Tools I use to transform ideas into working applications. Labels reflect honest hands-on familiarity—never arbitrary percentages."
        />

        {/* Interactive Category Tabs */}
        <ScrollReveal delay={0.1} className="mt-10 flex flex-wrap gap-2.5">
          {skillCategories.map((cat) => {
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`font-mono-tech rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition cursor-pointer ${
                  isActive
                    ? "border-[#C4B5FD] bg-[var(--accent-solid)] text-white shadow-[0_0_22px_rgba(124,58,237,0.48)]"
                    : "border-[rgba(139,92,246,0.28)] bg-[#141421] text-[#A1A1AA] hover:border-[#A78BFA] hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </ScrollReveal>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive 3D Orbit Canvas */}
          <ScrollReveal className="relative min-h-[340px] overflow-hidden rounded-3xl border border-[rgba(139,92,246,0.25)] bg-[#080810] lg:col-span-6 lg:min-h-[460px]">
            <div className="font-mono-tech pointer-events-none absolute left-5 top-5 z-10 rounded-full border border-[#8B5CF6]/30 bg-[#10101A]/85 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-[#C4B5FD]">
              Select Any Orbit Node
            </div>
            <TechEcosystem
              activeCategoryId={activeCategory.id}
              onSelectCategory={setActiveId}
            />
          </ScrollReveal>

          {/* Active Category Details */}
          <ScrollReveal delay={0.12} className="flex flex-col justify-between rounded-3xl border border-[rgba(139,92,246,0.25)] bg-[#141421]/85 p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
                    Active Layer
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                    {activeCategory.label}
                  </h3>
                </div>
                <span className="font-mono-tech rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                  {activeCategory.skills.length} items
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {activeCategory.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {activeCategory.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-white/10 bg-[#0E0E18] p-4 transition hover:border-[#8B5CF6]/45"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-base font-semibold text-white">
                        {skill.name}
                      </p>
                      <span
                        className={`font-mono-tech shrink-0 rounded-full border px-2 py-0.5 text-[9px] uppercase tracking-wider ${levelStyle[skill.level]}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {skill.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                Scale:
              </span>
              {(["Building", "Working Knowledge", "Exploring", "Learning"] as ExperienceLevel[]).map(
                (lvl) => (
                  <span
                    key={lvl}
                    className={`font-mono-tech rounded-full border px-2.5 py-0.5 text-[9px] uppercase tracking-wider ${levelStyle[lvl]}`}
                  >
                    {lvl}
                  </span>
                )
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
