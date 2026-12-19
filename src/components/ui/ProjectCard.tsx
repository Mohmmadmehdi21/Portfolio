import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectMockup } from "./ProjectMockup";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  reverse?: boolean;
}

export function ProjectCard({ project, reverse = false }: ProjectCardProps) {
  const isFlagship = Boolean(project.flagship);

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-3xl border transition-all duration-500",
        isFlagship
          ? "border-[#8B5CF6]/45 bg-gradient-to-br from-[#141425] via-[#10101D] to-[#0B0B14] shadow-[0_0_80px_rgba(139,92,246,0.14)]"
          : "border-[rgba(139,92,246,0.22)] bg-[#10101A]/90 hover:border-[#A78BFA]/45"
      )}
    >
      {isFlagship ? (
        <div
          className="ambient-orb pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-55"
          aria-hidden="true"
        />
      ) : null}

      <div
        className={cn(
          "relative grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10",
          reverse && "lg:[&>*:first-child]:order-2"
        )}
      >
        <div className={cn("lg:col-span-6", isFlagship && "lg:col-span-7")}>
          <ProjectMockup
            type={project.mockupType}
            screenshotPath={project.screenshotPath}
            title={project.title}
          />
        </div>

        <div
          className={cn(
            "flex flex-col justify-between gap-6 lg:col-span-6",
            isFlagship && "lg:col-span-5"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#A78BFA]">
                {project.number}
              </span>
              <span className="h-px w-5 bg-[#8B5CF6]/40" aria-hidden="true" />
              <span
                className={cn(
                  "font-mono-tech rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]",
                  project.tier === "FEATURED"
                    ? "bg-[var(--accent-solid)] text-white"
                    : "border border-[#C4B5FD]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]"
                )}
              >
                {project.tier}
              </span>
              <span className="font-mono-tech rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-[#D4D4D8]">
                {project.status}
              </span>
            </div>

            <h3 className="font-display mt-5 text-3xl font-bold uppercase tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h3>

            <p className="font-mono-tech mt-2 text-[11px] uppercase tracking-[0.16em] text-[#A78BFA]">
              {project.category}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {project.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-full border border-white/10 bg-[#141421] px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-[#D4D4D8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <Link
              href={`/projects/${project.slug}`}
              className="font-mono-tech inline-flex items-center gap-2 rounded-full bg-[var(--accent-solid)] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[var(--accent-solid-hover)] hover:shadow-[0_0_24px_rgba(124,58,237,0.5)]"
            >
              View Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/40 bg-[#141421] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-[#C4B5FD] hover:bg-[#8B5CF6]/15"
            >
              <Github className="h-3.5 w-3.5 text-[#A78BFA]" />
              GitHub Repo
            </a>

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[#D4D4D8] transition hover:border-[#A78BFA] hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
