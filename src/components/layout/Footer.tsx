"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, FileText, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { navItems, socialLinks } from "@/data/social";

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  const renderIcon = (id: string) => {
    switch (id) {
      case "github":
        return <Github className="h-4 w-4" />;
      case "linkedin":
        return <Linkedin className="h-4 w-4" />;
      case "email":
        return <Mail className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <footer className="relative border-t border-[rgba(139,92,246,0.2)] bg-[#080810]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#A78BFA]">
              {profile.monogram} · {profile.location}
            </p>
            <h3 className="font-display mt-3 text-3xl font-bold uppercase tracking-[-0.03em] text-white sm:text-4xl">
              {profile.fullName}
            </h3>
            <p className="mt-3 max-w-md text-sm text-[#A1A1AA]">
              &ldquo;{profile.footerNote}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 md:col-span-4 md:justify-end">
            {navItems.map((item) => (
              <Link
                key={item.sectionId}
                href={item.href}
                className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA] transition hover:text-[#C4B5FD]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex md:col-span-2 md:justify-end">
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Scroll back to top"
              className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#141421] px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white transition hover:border-[#C4B5FD] hover:bg-[#8B5CF6]/20 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#A78BFA]" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((link) => {
              const isExternal = link.id === "github" || link.id === "linkedin";
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={isExternal && !link.isPlaceholder ? "_blank" : undefined}
                  rel={isExternal && !link.isPlaceholder ? "noopener noreferrer" : undefined}
                  title={link.isPlaceholder ? link.helperText : link.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#10101A] px-3.5 py-2 text-xs text-[#A1A1AA] transition hover:border-[#8B5CF6]/50 hover:text-white"
                >
                  {renderIcon(link.id)}
                  <span>{link.label}</span>
                  {isExternal && !link.isPlaceholder ? (
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  ) : null}
                  {link.isPlaceholder ? (
                    <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A78BFA]/70">
                      soon
                    </span>
                  ) : null}
                </a>
              );
            })}
          </div>

          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            © {year} {profile.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
