"use client";

import React, { useEffect, useRef } from "react";
import { journeyMilestones } from "@/data/journey";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { registerGsap, MOTION_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-timeline-progress]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-timeline-track]",
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.4,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-milestone]").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: MOTION_EASE.smooth,
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[rgba(139,92,246,0.2)] bg-[#10101A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="08"
          eyebrow="Growth Timeline"
          title="THE JOURNEY IS THE DESTINATION."
          description="An honest progression of learning fundamentals, earning cloud & product foundations, and building real web and mobile software projects."
        />

        <div data-timeline-track className="relative mt-16 pl-8 sm:pl-12 lg:pl-0">
          {/* Base timeline line */}
          <div
            className="absolute bottom-2 left-3 top-2 w-px bg-white/10 lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          />
          {/* Animated glowing purple progress line */}
          <div
            data-timeline-progress
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-gradient-to-b from-[#C4B5FD] via-[#8B5CF6] to-[#6D28D9] shadow-[0_0_16px_rgba(139,92,246,0.85)] lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-14">
            {journeyMilestones.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={milestone.id}
                  data-milestone
                  className="relative grid lg:grid-cols-2 lg:gap-12"
                >
                  {/* Milestone marker dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 z-10 flex h-4 w-4 items-center justify-center rounded-full border border-[#C4B5FD] bg-[#080810] shadow-[0_0_14px_rgba(139,92,246,0.9)] sm:-left-[41px] lg:left-1/2 lg:-translate-x-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                  </span>

                  <div
                    className={
                      isLeft
                        ? "lg:col-start-1 lg:pr-8 lg:text-right"
                        : "lg:col-start-2 lg:pl-8 lg:text-left"
                    }
                  >
                    <div className="rounded-2xl border border-[rgba(139,92,246,0.22)] bg-[#141421]/85 p-6 transition hover:border-[#A78BFA]/50">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
                        {milestone.phase}
                      </span>
                      <h3 className="font-display mt-2 text-xl font-bold text-white sm:text-2xl">
                        {milestone.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#C4B5FD]">
                        {milestone.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {milestone.description}
                      </p>
                      <div
                        className={`mt-4 flex flex-wrap gap-2 ${
                          isLeft ? "lg:justify-end" : "lg:justify-start"
                        }`}
                      >
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-tech rounded-full border border-white/10 bg-[#0C0C16] px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-[#D4D4D8]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
