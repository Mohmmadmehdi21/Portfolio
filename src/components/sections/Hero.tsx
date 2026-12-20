"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { registerGsap, MOTION_EASE } from "@/lib/animations";
import { scrollToSection } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Button } from "@/components/ui/Button";
import { ParticleBackground } from "@/components/3d/ParticleBackground";

const HeroScene = dynamic(
  () => import("@/components/3d/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/5 blur-sm" />
      </div>
    ),
  }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const { gsap } = registerGsap();
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-stagger]",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: isCoarsePointer ? 0.7 : 0.95,
          stagger: isCoarsePointer ? 0.045 : 0.1,
          delay: 0.15,
          ease: MOTION_EASE.cinematic,
          clearProps: "transform",
        }
      );

      if (!isCoarsePointer) {
        gsap.to("[data-hero-parallax]", {
          y: -70,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080810] pt-24 pb-16"
    >
      {/* Subtle grid + particle dust + ambient lighting */}
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
      <ParticleBackground density="medium" />
      <div
        className="ambient-orb pointer-events-none absolute -top-32 right-[-10%] h-[680px] w-[680px] rounded-full opacity-80"
        aria-hidden="true"
      />
      <div
        className="ambient-orb pointer-events-none absolute bottom-[-22%] left-[-12%] h-[520px] w-[520px] rounded-full opacity-45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* Left Editorial Identity */}
        <div className="w-full min-w-0 lg:col-span-7">
          <div
            data-hero-stagger
            className="font-mono-tech mb-6 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[#8B5CF6]/35 bg-[#141421]/85 py-1.5 pl-1.5 pr-4 text-xs uppercase tracking-[0.16em] text-[#C4B5FD] sm:gap-3 sm:tracking-[0.22em]"
          >
            {profile.hasProfileImage ? (
              <Image
                src={profile.profileImage}
                alt={profile.fullName}
                width={28}
                height={28}
                sizes="28px"
                priority
                className="h-7 w-7 rounded-full border border-[#A78BFA]/60 object-cover object-top"
              />
            ) : (
              <span className="ml-2.5 h-1.5 w-1.5 rounded-full bg-[#A78BFA] shadow-[0_0_10px_#A78BFA]" />
            )}
            <span className="whitespace-nowrap">{profile.fullName}</span>
            <span className="text-[#8B5CF6]">·</span>
            <span className="text-[#E4E4E7]">Full Stack Developer</span>
          </div>

          <h1
            data-hero-stagger
          className="font-display min-w-0 text-[clamp(2.35rem,7.2vw,6.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-white"
          >
            <span className="block">{profile.heroHeadlineLine1}</span>
            <span className="text-accent-gradient block">{profile.heroHeadlineLine2}</span>
          </h1>

          <p
            data-hero-stagger
            className="font-mono-tech mt-6 text-xs uppercase tracking-[0.2em] text-[#A78BFA] sm:text-sm"
          >
            {profile.roleLine}
          </p>

          <MagneticButton className="mt-7">
            <Button size="lg" href="#projects">
              View My Projects
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </MagneticButton>

          <p
            data-hero-stagger
            className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {profile.heroDescription}
          </p>

          <div
            data-hero-stagger
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollToSection("contact")}
              >
                Let&apos;s Connect
              </Button>
            </MagneticButton>
          </div>

          {/* Secondary Links */}
          <div
            data-hero-stagger
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6"
          >
            {socialLinks
              .filter((link) => link.id !== "email")
              .map((link) => {
                const Icon =
                  link.id === "github"
                    ? Github
                    : link.id === "linkedin"
                    ? Linkedin
                    : FileText;
                const external = (link.id === "github" || link.id === "linkedin") && !link.isPlaceholder;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    title={link.isPlaceholder ? link.helperText : link.label}
                    className="font-mono-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A1A1AA] transition hover:text-[#C4B5FD]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#A78BFA]" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A1A1AA]/75">
              {profile.location}
            </span>
          </div>
        </div>

        {/* Right Interactive 3D Geometric Core */}
        <div
          data-hero-parallax
          className="relative flex h-[340px] w-full items-center justify-center sm:h-[430px] lg:col-span-5 lg:h-[540px]"
        >
          <div
            className="pointer-events-none absolute inset-6 rounded-full border border-[#8B5CF6]/15"
            aria-hidden="true"
          />
          <HeroScene />
          <div className="font-mono-tech pointer-events-none absolute bottom-2 right-2 hidden rounded-full border border-[#8B5CF6]/30 bg-[#080810]/80 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#C4B5FD] sm:block">
            Interactive 3D Geometry · Move Pointer
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="font-mono-tech group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#A1A1AA] transition hover:text-white cursor-pointer md:flex"
      >
        <span>Scroll</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#10101A]/70 transition group-hover:border-[#C4B5FD]">
          <ArrowDown className="h-3.5 w-3.5 text-[#A78BFA] transition group-hover:translate-y-0.5" />
        </span>
      </button>

      {/* Smooth bottom gradient blend into About */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#10101A] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
