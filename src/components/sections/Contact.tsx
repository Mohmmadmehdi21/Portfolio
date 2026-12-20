"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Send,
  Mail,
  Copy,
  Check,
  FileText,
  Github,
  Linkedin,
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import { socialConfig } from "@/data/social";
import { contactSchema } from "@/lib/validation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string; fallbackMailto?: boolean };

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const formStartedAtRef = React.useRef(0);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API denied
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FormState]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "loading") return;
    setFieldErrors({});

    // Read the submitted controls so browser autofill is included even when it
    // did not dispatch input/change events that update React state.
    const submitted = Object.fromEntries(new FormData(e.currentTarget).entries());
    const values: FormState = {
      name: String(submitted.name ?? form.name).trim(),
      email: String(submitted.email ?? form.email).trim(),
      subject: String(submitted.subject ?? form.subject).trim(),
      message: String(submitted.message ?? form.message).trim(),
      website: String(submitted.website ?? form.website),
    };
    setForm(values);
    const formStartedAt = formStartedAtRef.current;
    const parsed = contactSchema.safeParse({ ...values, formStartedAt });

    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      const firstIssue = parsed.error.issues[0];
      setFieldErrors(nextErrors);
      setStatus({
        kind: "error",
        message: firstIssue?.message || "Please review the highlighted fields before sending.",
      });
      return;
    }

    setStatus({ kind: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          formStartedAt,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const message = res.status === 429
          ? "Too many requests. Please try again later."
          : data?.error || "Could not send your message right now. Please reach out directly by email.";
        setStatus({
          kind: "error",
          message,
          fallbackMailto: Boolean(data?.notConfigured) || res.status >= 500,
        });
        return;
      }

      setStatus({
        kind: "success",
        message: data?.message || "Your message has been delivered. Thank you for connecting!",
      });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      formStartedAtRef.current = Date.now();
    } catch {
      setStatus({
        kind: "error",
        message: "Network error while sending. Please email me directly below.",
        fallbackMailto: true,
      });
    }
  };

  const mailtoSubject = encodeURIComponent(form.subject || "Portfolio Inquiry");
  const mailtoBody = encodeURIComponent(
    form.message
      ? `${form.message}\n\n— ${form.name || ""} (${form.email || ""})`
      : ""
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[rgba(139,92,246,0.22)] bg-[#080810] py-24 sm:py-32"
    >
      <div
        className="ambient-orb pointer-events-none absolute -bottom-32 left-1/2 h-[640px] w-[780px] -translate-x-1/2 rounded-full opacity-55"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left CTA Copy */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeading
                index="11"
                eyebrow="Contact"
                title="LET'S BUILD SOMETHING EXTRAORDINARY."
                description="Have an interesting idea, a challenging problem, or an opportunity to collaborate? Let's connect and create something meaningful."
              />

              <ScrollReveal delay={0.12} className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#8B5CF6]/25 bg-[#141421]/80 px-5 py-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="truncate text-sm font-medium text-white hover:text-[#C4B5FD]"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-wider text-[#C4B5FD] transition hover:border-[#A78BFA] cursor-pointer"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#10101A]/80 px-5 py-3.5 text-sm text-[#A1A1AA]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                  <span>{profile.location}</span>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2} className="mt-7 flex flex-wrap gap-3">
                <MagneticButton>
                  <Link
                    href={profile.hasResumePdf ? profile.resumePdfUrl : "/resume"}
                    className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-5 py-3 text-xs uppercase tracking-[0.16em] text-white transition hover:bg-[var(--accent-solid)]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {profile.hasResumePdf ? "Download Resume" : "View Resume"}
                  </Link>
                </MagneticButton>

                {socialConfig.githubUrl ? (
                  <a
                    href={socialConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#D4D4D8] hover:border-[#A78BFA] hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                ) : (
                  <span
                    title="Add githubUrl in src/data/social.ts"
                    className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#A1A1AA]/70"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Soon
                  </span>
                )}

                {socialConfig.linkedinUrl ? (
                  <a
                    href={socialConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#D4D4D8] hover:border-[#A78BFA] hover:text-white"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                ) : (
                  <span
                    title="Add linkedinUrl in src/data/social.ts"
                    className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#A1A1AA]/70"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn Soon
                  </span>
                )}
              </ScrollReveal>
            </div>
          </div>

          {/* Right Working Contact Form */}
          <ScrollReveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[rgba(139,92,246,0.28)] bg-[#10101A]/90 p-6 backdrop-blur-xl sm:p-8 lg:p-10"
            >
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  maxLength={255}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-tech mb-2 block text-xs uppercase tracking-[0.2em] text-[#C4B5FD]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                  />
                  {fieldErrors.name ? (
                    <p id="contact-name-error" className="mt-1.5 text-sm text-rose-400">
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech mb-2 block text-xs uppercase tracking-[0.2em] text-[#C4B5FD]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                  />
                  {fieldErrors.email ? (
                    <p id="contact-email-error" className="mt-1.5 text-sm text-rose-400">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono-tech mb-2 block text-xs uppercase tracking-[0.2em] text-[#C4B5FD]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={140}
                  autoComplete="off"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project idea, collaboration, or question"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                />
                {fieldErrors.subject ? (
                  <p id="contact-subject-error" className="mt-1.5 text-sm text-rose-400">
                    {fieldErrors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-mono-tech mb-2 block text-xs uppercase tracking-[0.2em] text-[#C4B5FD]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  minLength={12}
                  maxLength={3000}
                  autoComplete="off"
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about what you'd like to build or discuss..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0B14] px-4 py-3 text-sm leading-relaxed text-white placeholder-[#A1A1AA]/50 transition focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                />
                {fieldErrors.message ? (
                  <p id="contact-message-error" className="mt-1.5 text-sm text-rose-400">
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              {status.kind === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              {status.kind === "error" ? (
                <div
                  role="alert"
                  className="mt-5 space-y-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{status.message}</span>
                  </div>
                  {status.fallbackMailto ? (
                    <a
                      href={`mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="font-mono-tech ml-7 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#C4B5FD] underline underline-offset-4 hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Pre-filled Email Draft
                    </a>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.kind === "loading"}
                  className="font-mono-tech inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-solid)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(124,58,237,0.34)] transition hover:bg-[var(--accent-solid-hover)] hover:shadow-[0_0_32px_rgba(124,58,237,0.52)] disabled:opacity-60 cursor-pointer"
                >
                  {status.kind === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A1AA]/75">
                  Validated · Spam Protected
                </span>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
