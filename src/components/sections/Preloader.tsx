"use client";

import React, { useEffect, useRef, useState } from "react";
import { registerGsap, MOTION_EASE } from "@/lib/animations";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const checkedSessionRef = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // Guard against React Strict Mode double-invoking sessionStorage write
    if (!checkedSessionRef.current) {
      checkedSessionRef.current = true;
      try {
        if (sessionStorage.getItem("mm_intro_seen") === "true") {
          setVisible(false);
          return;
        }
        sessionStorage.setItem("mm_intro_seen", "true");
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    }

    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => setVisible(false), 350);
      return () => window.clearTimeout(quickTimer);
    }

    const root = rootRef.current;
    if (!root) {
      setVisible(false);
      return;
    }

    // Hard safety timeout so preloader can never block the website
    const safetyTimer = window.setTimeout(() => setVisible(false), 2900);

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          setVisible(false);
        },
      });

      tl.fromTo(
        "[data-intro-bar]",
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.45, ease: MOTION_EASE.cinematic }
      )
        .fromTo(
          "[data-intro-name]",
          { y: 28, opacity: 0, letterSpacing: "0.35em" },
          {
            y: 0,
            opacity: 1,
            letterSpacing: "0.18em",
            duration: 0.72,
            ease: MOTION_EASE.cinematic,
          },
          "-=0.18"
        )
        .fromTo(
          "[data-intro-role]",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.08,
            ease: MOTION_EASE.smooth,
          },
          "-=0.3"
        )
        .to(
          "[data-intro-content]",
          { opacity: 0, y: -16, duration: 0.35, ease: MOTION_EASE.subtle },
          "+=0.38"
        )
        .to(
          root,
          { opacity: 0, duration: 0.4, ease: MOTION_EASE.smooth },
          "-=0.15"
        );
    }, root);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      onClick={() => setVisible(false)}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080810] px-6 text-center"
    >
      {/* Subtle purple ambient horizon */}
      <div
        className="pointer-events-none absolute bottom-[-22%] left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.09)_0%,transparent_60%)]"
        aria-hidden="true"
      />

      {/* Audio-inspired visual bar */}
      <div data-intro-content className="relative z-10 flex flex-col items-center">
        <div
          data-intro-bar
          className="mb-7 h-[2px] w-16 origin-center rounded-full bg-gradient-to-r from-transparent via-[#C4B5FD] to-transparent shadow-[0_0_20px_rgba(167,139,250,0.9)]"
        />

        <p
          data-intro-name
          className="font-display text-2xl font-bold uppercase tracking-[0.18em] text-white sm:text-4xl md:text-5xl"
        >
          {profile.fullName}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {profile.roles.map((role, index) => (
            <span
              key={role}
              data-intro-role
              className="font-mono-tech inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#A78BFA] sm:text-xs"
            >
              {role}
              {index < profile.roles.length - 1 ? (
                <span className="h-1 w-1 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
              ) : null}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setVisible(false);
          }}
          className="font-mono-tech mt-10 text-[10px] uppercase tracking-[0.24em] text-[#A1A1AA]/70 transition hover:text-white cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
