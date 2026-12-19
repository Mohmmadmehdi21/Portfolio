import React from "react";
import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/animations/TextReveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "font-mono-tech mb-4 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#A78BFA]",
          align === "center" && "justify-center"
        )}
      >
        <span className="inline-block h-px w-8 bg-[#8B5CF6]/70" aria-hidden="true" />
        <span>
          {index} / {eyebrow}
        </span>
      </div>
      <TextReveal
        as="h2"
        className="font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
      >
        {title}
      </TextReveal>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
