import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Github,
  ExternalLink,
  Layers,
  Target,
  AlertTriangle,
  Compass,
} from "lucide-react";
import { projects, getProjectBySlug, type ProjectFeature } from "@/data/projects";
import { ProjectMockup } from "@/components/ui/ProjectMockup";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | MOHD MEHDI`,
      description: project.shortDescription,
      images: ["/og-image.jpg"],
    },
  };
}

const featureBadgeStyle: Record<ProjectFeature["status"], string> = {
  Implemented: "border-[#8B5CF6]/55 bg-[#8B5CF6]/20 text-[#C4B5FD]",
  "In Progress": "border-[#A78BFA]/35 bg-[#A78BFA]/10 text-[#E4E4E7]",
  Planned: "border-white/15 bg-white/5 text-[#A1A1AA]",
};

const featureIconMap: Record<ProjectFeature["status"], React.ComponentType<{ className?: string }>> = {
  Implemented: CheckCircle2,
  "In Progress": Clock,
  Planned: Sparkles,
};

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080810] pt-28 pb-24">
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="ambient-orb pointer-events-none absolute right-[-12%] top-0 h-[560px] w-[560px] rounded-full opacity-55"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Back Breadcrumb */}
        <Link
          href="/#projects"
          className="font-mono-tech inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] transition hover:text-[#C4B5FD]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Projects
        </Link>

        {/* Project Hero */}
        <header className="mt-8 border-b border-white/10 pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#A78BFA]">
              PROJECT {project.number}
            </span>
            <span className="h-px w-6 bg-[#8B5CF6]/45" aria-hidden="true" />
            <span className="font-mono-tech rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#C4B5FD]">
              {project.status}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
              {project.timeframe}
            </span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-[#C4B5FD] sm:text-xl">{project.subtitle}</p>
          <p className="font-mono-tech mt-3 text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
            {project.category}
          </p>

          {/* Links */}
          <div className="mt-8 flex flex-wrap gap-3">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-2 rounded-full bg-[var(--accent-solid)] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white transition hover:bg-[var(--accent-solid-hover)]"
              >
                <Github className="h-4 w-4" />
                View Repository
              </a>
            ) : (
              <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141421] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                <Github className="h-4 w-4 text-[#A78BFA]" />
                Repository Link Configurable
              </span>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white transition hover:bg-[#8B5CF6]/15"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            ) : null}
          </div>
        </header>

        {/* Primary Visual Preview / Screenshot */}
        <section className="mt-12" aria-label="Project visual preview">
          <ProjectMockup
            type={project.mockupType}
            screenshotPath={project.screenshotPath}
            title={project.title}
          />
        </section>

        {/* 1. Overview & 2. Problem Statement */}
        <section className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[rgba(139,92,246,0.25)] bg-[#10101A]/90 p-7 sm:p-9 lg:col-span-7">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
              01 / Project Overview
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#D4D4D8]">
              {project.overview}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#141421]/85 p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center gap-2 text-[#A78BFA]">
              <AlertTriangle className="h-4 w-4" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                02 / Problem Statement
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              {project.problemStatement}
            </p>
          </div>
        </section>

        {/* 3. Objectives & 5. Technology Stack */}
        <section className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-[#10101A]/85 p-7 sm:p-9 lg:col-span-7">
            <div className="flex items-center gap-2 text-[#A78BFA]">
              <Target className="h-4 w-4" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                03 / Project Objectives
              </p>
            </div>
            <ul className="mt-5 space-y-3">
              {project.objectives.map((goal) => (
                <li key={goal} className="flex items-start gap-3 text-sm text-[#D4D4D8]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[rgba(139,92,246,0.25)] bg-[#141421]/85 p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center gap-2 text-[#A78BFA]">
              <Layers className="h-4 w-4" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                05 / Technology Stack
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-full border border-[#8B5CF6]/35 bg-[#0C0C16] px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Features (explicitly labeled by status) */}
        <section className="mt-14">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#A78BFA]">
            04 / Capabilities &amp; Status
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold uppercase tracking-tight text-white">
            Features &amp; Roadmap
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.features.map((feature) => {
              const Icon = featureIconMap[feature.status];
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-[#10101A]/90 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-white">
                      {feature.title}
                    </h3>
                    <span
                      className={`font-mono-tech inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[9px] uppercase tracking-wider ${featureBadgeStyle[feature.status]}`}
                    >
                      <Icon className="h-3 w-3" />
                      {feature.status}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Development Approach & 8. Challenges & Learnings */}
        <section className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#10101A]/85 p-7 sm:p-9">
            <div className="flex items-center gap-2 text-[#A78BFA]">
              <Compass className="h-4 w-4" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                06 / Development Approach
              </p>
            </div>
            <ul className="mt-5 space-y-3">
              {project.developmentApproach.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D8]">
                  <span className="font-mono-tech text-xs text-[#A78BFA]">0{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[rgba(139,92,246,0.22)] bg-[#141421]/85 p-7 sm:p-9">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
              08 / Challenges &amp; Learnings
            </p>
            <ul className="mt-5 space-y-3">
              {project.challengesAndLearnings.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-16 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col rounded-2xl border border-white/10 bg-[#10101A]/80 p-5 transition hover:border-[#8B5CF6]/55"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-1" />
              Previous Project
            </span>
            <span className="font-display mt-2 text-xl font-bold uppercase text-white group-hover:text-[#C4B5FD]">
              {prevProject.number} · {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end rounded-2xl border border-white/10 bg-[#10101A]/80 p-5 text-right transition hover:border-[#8B5CF6]/55"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </span>
            <span className="font-display mt-2 text-xl font-bold uppercase text-white group-hover:text-[#C4B5FD]">
              {nextProject.number} · {nextProject.title}
            </span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
