import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: "Printable resume overview of MOHD MEHDI — Full Stack Developer & Software Developer.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#080810] pt-28 pb-20 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="font-mono-tech inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            {profile.hasResumePdf ? (
              <a
                href={profile.resumePdfUrl}
                download
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#8B5CF6]/15"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            ) : null}
            <PrintResumeButton />
          </div>
        </div>

        <article className="print-sheet rounded-3xl border border-[rgba(139,92,246,0.28)] bg-[#10101A] p-8 sm:p-12">
          <header className="border-b border-white/15 pb-6 print:border-black/20">
            <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-white print:text-black sm:text-4xl">
              {profile.fullName}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#A78BFA] print:text-neutral-700">
              {profile.roleLine}
            </p>
            <p className="font-mono-tech mt-3 text-[11px] text-[#A1A1AA] print:text-neutral-600">
              {profile.email} · {profile.location}
              {profile.showPhonePublicly ? ` · ${profile.phone}` : ""}
            </p>
          </header>

          <section className="mt-7">
            <h2 className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD] print:text-black">
              Education
            </h2>
            <div className="mt-2">
              <p className="font-semibold text-white print:text-black">
                {profile.education.degree} — {profile.education.field}
              </p>
              <p className="text-sm text-[#D4D4D8] print:text-neutral-800">
                {profile.education.institution}, {profile.education.location}
              </p>
              <p className="text-xs text-[#A1A1AA] print:text-neutral-600">
                {profile.education.period}
                {profile.education.showCgpa && profile.education.cgpa
                  ? ` · CGPA: ${profile.education.cgpa}`
                  : ""}
              </p>
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD] print:text-black">
              Selected Projects
            </h2>
            <div className="mt-3 space-y-4">
              {projects.map((p) => (
                <div key={p.slug} className="border-b border-white/10 pb-3 last:border-b-0 print:border-black/10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-white print:text-black">
                      {p.title} — <span className="font-normal text-[#A1A1AA] print:text-neutral-700">{p.subtitle}</span>
                    </h3>
                    <span className="font-mono-tech text-[10px] uppercase text-[#A78BFA] print:text-neutral-600">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8] print:text-neutral-800">
                    {p.shortDescription}
                  </p>
                  <p className="mt-1 text-[11px] text-[#A1A1AA] print:text-neutral-600">
                    Stack: {p.technologies.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD] print:text-black">
              Technical Skills
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <p className="text-xs font-semibold text-white print:text-black">{cat.label}</p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA] print:text-neutral-700">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD] print:text-black">
              Certifications &amp; Bootcamps
            </h2>
            <div className="mt-3 space-y-3">
              {profile.credentials.map((cred) => (
                <div key={cred.id}>
                  <p className="text-sm font-semibold text-white print:text-black">
                    {cred.title}{" "}
                    <span className="font-normal text-[#A1A1AA] print:text-neutral-600">
                      ({cred.date})
                    </span>
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[#D4D4D8] print:text-neutral-800">
                    {cred.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7 border-t border-white/10 pt-5 print:border-black/15">
            <p className="text-xs text-[#A1A1AA] print:text-neutral-700">
              Languages: {profile.languages.join(", ")}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
