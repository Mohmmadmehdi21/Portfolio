"use client";

import React, { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(next);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-white/5"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#C4B5FD] shadow-[0_0_12px_rgba(139,92,246,0.8)] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
