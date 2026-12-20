"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

let revealObserver: IntersectionObserver | null = null;

function getRevealObserver() {
  if (typeof IntersectionObserver === "undefined") return null;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.dataset.reveal = "visible";
          revealObserver?.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.02 }
    );
  }
  return revealObserver;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 32,
  duration = 0.7,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) {
      el.dataset.reveal = "visible";
      return;
    }

    const observer = getRevealObserver();
    if (!observer) {
      el.dataset.reveal = "visible";
      return;
    }

    el.dataset.reveal = "pending";
    el.style.setProperty("--reveal-y", `${Math.max(-16, Math.min(y, 16))}px`);
    el.style.setProperty("--reveal-duration", `${Math.max(0.35, Math.min(duration, 0.8))}s`);
    el.style.setProperty("--reveal-delay", `${Math.max(0, Math.min(delay, 0.2))}s`);
    observer.observe(el);

    return () => observer.unobserve(el);
  }, [delay, y, duration, reducedMotion]);

  return (
    <div ref={ref} className={cn("scroll-reveal", className)}>
      {children}
    </div>
  );
}
