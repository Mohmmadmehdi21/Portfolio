import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080810] px-6 text-center">
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="ambient-orb pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-xl">
        <p className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#A78BFA]">
          Error 404 // Route Not Found
        </p>
        <h1 className="font-display text-accent-gradient mt-4 text-7xl font-bold tracking-[-0.04em] sm:text-9xl">
          404
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          This coordinate doesn&apos;t exist in the digital universe. Let&apos;s bring you back home.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="font-mono-tech inline-flex items-center gap-2 rounded-full bg-[var(--accent-solid)] px-6 py-3 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[var(--accent-solid-hover)] hover:shadow-[0_0_24px_rgba(124,58,237,0.5)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
