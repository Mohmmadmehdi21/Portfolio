"use client";

import React, { useEffect, useRef } from "react";
import { registerGsap, MOTION_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "h1" | "h2" | "h3" | "p";
}

export function TextReveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      const inner = el.querySelector("[data-reveal-inner]");
      if (!inner) return;
      gsap.fromTo(
        inner,
        { yPercent: 112, opacity: 0.1 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          delay,
          ease: MOTION_EASE.cinematic,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, reducedMotion]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag data-reveal-inner className={cn("block", className)}>
        {children}
      </Tag>
    </div>
  );
}
