"use client";

import React from "react";
import { exploringTopics } from "@/data/journey";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function Exploring() {
  return (
    <section
      id="exploring"
      className="relative overflow-hidden border-t border-[rgba(139,92,246,0.2)] bg-[#0C0C16] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="10"
          eyebrow="Currently Exploring"
          title="ALWAYS BUILDING. ALWAYS LEARNING."
          description="Topics, architectures, and emerging ideas actively guiding my next experiments and product builds."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exploringTopics.map((topic, idx) => (
            <ScrollReveal key={topic.id} delay={idx * 0.04} className="h-full">
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#141421]/80 p-5 transition duration-300 hover:border-[#8B5CF6]/55 hover:bg-[#171728]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                      {topic.label}
                    </span>
                    <span className="font-mono-tech text-xs text-[#A1A1AA]/70">
                      {topic.index}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold leading-snug text-white transition group-hover:text-[#C4B5FD]">
                    {topic.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {topic.description}
                  </p>
                </div>
                <div className="mt-5 h-px w-full bg-gradient-to-r from-[#8B5CF6]/60 via-[#8B5CF6]/15 to-transparent transition-all group-hover:from-[#C4B5FD]" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
