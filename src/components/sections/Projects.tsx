"use client";

import React, { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { socialConfig } from "@/data/social";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { registerGsap } from "@/lib/animations";
import { ArrowUpRight, Github } from "lucide-react";

const filters = ["All", "Full-Stack Monorepo", "Mobile Applications"] as const;
type FilterOption = (typeof filters)[number];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  useEffect(() => {
    const { ScrollTrigger } = registerGsap();
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [activeFilter]);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080810] py-24 sm:py-32"
    >
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div
        className="ambient-orb pointer-events-none absolute left-[-15%] top-1/4 h-[620px] w-[620px] rounded-full opacity-40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="06"
            eyebrow="GitHub-Verified Projects"
            title="THINGS I'VE BUILT."
            description="Public software development repositories audited directly from GitHub—presenting verified tech stacks, real source structures, and honest project statuses."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((option) => {
              const selected = activeFilter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  className={`font-mono-tech rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.16em] transition cursor-pointer ${
                    selected
                      ? "border-[#C4B5FD] bg-[var(--accent-solid)] text-white shadow-[0_0_18px_rgba(124,58,237,0.45)]"
                      : "border-white/10 bg-[#141421] text-[#A1A1AA] hover:border-[#8B5CF6]/50 hover:text-white"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 space-y-10 sm:space-y-14">
          {visibleProjects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index === 0 ? 0 : 0.06} y={40}>
              <ProjectCard project={project} reverse={index % 2 === 1 && !project.flagship} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.12} className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#10101A]/80 px-6 py-5">
          <p className="text-sm text-[#A1A1AA]">
            Explore source code, commit histories, and future repositories directly on GitHub.
          </p>
          <a
            href={socialConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 bg-[#141421] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white transition hover:bg-[var(--accent-solid)]"
          >
            <Github className="h-3.5 w-3.5" />
            Visit GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
