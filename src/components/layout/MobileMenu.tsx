"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ArrowUpRight, FileText } from "lucide-react";
import { navItems, socialLinks } from "@/data/social";
import { profile } from "@/data/profile";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (href: string, sectionId: string) => void;
}

export function MobileMenu({
  open,
  onClose,
  activeSection,
  onNavigate,
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[80] bg-[#080810]/98 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
        open ? "visible pointer-events-auto opacity-100" : "invisible pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
      inert={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      id="mobile-navigation"
    >
      <div className="ambient-orb pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-50" />
      <div className="relative flex h-full flex-col justify-between px-6 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <span className="font-display flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B5CF6]/50 bg-[#141421] text-xs font-bold tracking-wider text-white">
              {profile.monogram}
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#A1A1AA]">
              {profile.fullName}
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8B5CF6]/35 bg-[#141421] text-white transition hover:border-[#A78BFA]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="my-auto flex flex-col gap-3" aria-label="Mobile primary">
          {navItems.map((item, idx) => {
            const isActive = activeSection === item.sectionId;
            return (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(item.href, item.sectionId);
                }}
                style={{ transitionDelay: open ? `${idx * 45}ms` : "0ms" }}
                className={`group flex items-baseline justify-between border-b border-white/10 py-3.5 text-left transition-all duration-500 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <span
                  className={`font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl ${
                    isActive ? "text-[#C4B5FD]" : "text-white group-hover:text-[#A78BFA]"
                  }`}
                >
                  {item.label}
                </span>
                <span className="font-mono-tech text-xs text-[#A78BFA]">
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-3">
            <Link
              href={profile.hasResumePdf ? profile.resumePdfUrl : "/resume"}
              onClick={onClose}
              className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </Link>
            {socialLinks
              .filter((link) => link.id !== "resume" && !link.isPlaceholder)
              .map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.id === "email" ? undefined : "_blank"}
                  rel={link.id === "email" ? undefined : "noopener noreferrer"}
                  className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
          </div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
            {profile.location} · {profile.email}
          </p>
        </div>
      </div>
    </div>
  );
}
