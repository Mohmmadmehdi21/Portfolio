"use client";

import React, { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { registerGsap, MOTION_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-phil-line]",
        { x: -30, opacity: 0.15 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: MOTION_EASE.smooth,
          scrollTrigger: {
            trigger: "[data-phil-list]",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-phil-headline]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: MOTION_EASE.cinematic,
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-[rgba(139,92,246,0.2)] bg-[#080810] py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(139,92,246,0.06),transparent_40%,rgba(139,92,246,0.05))]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="font-mono-tech mb-6 text-[11px] uppercase tracking-[0.26em] text-[#A78BFA]">
          04 / Editorial Philosophy
        </p>

        <h2
          data-phil-headline
          className="font-display text-[clamp(2.4rem,6.8vw,6.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white"
        >
          I DON&apos;T JUST WRITE CODE.
          <span className="text-accent-gradient block">I BUILD SOLUTIONS.</span>
        </h2>

        <blockquote className="mt-10 max-w-3xl border-l-2 border-[#8B5CF6] pl-6 text-lg leading-relaxed text-[#D4D4D8] sm:text-xl">
          &ldquo;{profile.philosophyQuote}&rdquo;
        </blockquote>

        <div
          data-phil-list
          className="mt-14 divide-y divide-white/10 border-y border-white/10"
        >
          {profile.philosophyLines.map((line, index) => (
            <div
              key={line}
              data-phil-line
              className="group flex flex-col gap-2 py-5 transition-colors hover:bg-[#8B5CF6]/[0.04] sm:flex-row sm:items-center sm:justify-between sm:px-3"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono-tech text-xs text-[#A78BFA]">
                  0{index + 1}
                </span>
                <p className="font-display text-xl font-medium tracking-[-0.01em] text-white transition group-hover:text-[#C4B5FD] sm:text-2xl md:text-3xl">
                  {line}
                </p>
              </div>
              <span className="font-mono-tech hidden text-[10px] uppercase tracking-[0.24em] text-[#A1A1AA] sm:inline">
                Principle
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
