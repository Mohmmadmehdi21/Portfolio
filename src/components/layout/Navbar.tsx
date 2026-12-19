"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { navItems } from "@/data/social";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      if (pathname.startsWith("/projects")) setActiveSection("projects");
      else setActiveSection("");
      return;
    }

    const ids = navItems.map((item) => item.sectionId);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleNavigate = (href: string, sectionId: string) => {
    if (pathname === "/") {
      scrollToSection(sectionId);
    } else {
      router.push(href);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${scrolled
          ? "border-b border-[rgba(139,92,246,0.22)] bg-[#080810]/85 py-3.5 backdrop-blur-xl"
          : "bg-transparent py-5"
          }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] rounded-lg"
            aria-label="MOHD MEHDI home"
          >
            <span className="font-display flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B5CF6]/50 bg-[#141421] text-xs font-bold tracking-wider text-white transition group-hover:border-[#C4B5FD] group-hover:shadow-[0_0_18px_rgba(139,92,246,0.45)]">
              {profile.monogram}
            </span>
            <span className="hidden font-display text-sm font-semibold uppercase tracking-[0.14em] text-white sm:inline">
              {profile.fullName}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#10101A]/70 px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleNavigate(item.href, item.sectionId)}
                  className={`font-mono-tech relative rounded-full px-3 xl:px-4 py-1.5 text-[10px] xl:text-[11px] uppercase tracking-[0.14em] xl:tracking-[0.16em] whitespace-nowrap transition-colors cursor-pointer ${isActive
                    ? "text-white"
                    : "text-[#A1A1AA] hover:text-white"
                    }`}
                >
                  {isActive ? (
                    <span
                      className="absolute inset-0 -z-10 rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/20"
                      aria-hidden="true"
                    />
                  ) : null}
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavigate("/#contact", "contact")}
              className="font-mono-tech hidden items-center rounded-full border border-[#8B5CF6]/55 bg-[#8B5CF6]/15 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[var(--accent-solid)] hover:shadow-[0_0_24px_rgba(124,58,237,0.48)] cursor-pointer lg:inline-flex"
            >
              Let&apos;s Talk
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#141421]/90 text-white transition hover:border-[#A78BFA] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
    </>
  );
}
