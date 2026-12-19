import React from "react";
import Image from "next/image";
import {
  Building2,
  Users,
  ShieldCheck,
  Bell,
  MessageSquare,
  BarChart3,
  Smartphone,
  Wallet,
  PieChart,
  FileSpreadsheet,
  FileText,
  Receipt,
  GraduationCap,
  Calendar,
  BookOpen,
  ClipboardCheck,
  Home,
  QrCode,
} from "lucide-react";
import type { ProjectMockupType } from "@/data/projects";

interface ProjectMockupProps {
  type: ProjectMockupType;
  screenshotPath?: string;
  title: string;
}

export function ProjectMockup({ type, screenshotPath, title }: ProjectMockupProps) {
  if (screenshotPath) {
    return (
      <div className="relative min-h-[260px] h-full w-full overflow-hidden rounded-2xl border border-[#8B5CF6]/30 bg-[#0D0D16]">
        <Image
          src={screenshotPath}
          alt={`${title} screenshot`}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          loading="lazy"
          className="object-cover"
        />
      </div>
    );
  }

  switch (type) {
    case "resolvex":
      return (
        <div className="relative flex h-full min-h-[310px] w-full flex-col overflow-hidden rounded-2xl border border-[#8B5CF6]/40 bg-[#0A0A14] p-4 shadow-[0_0_50px_rgba(139,92,246,0.16)] sm:p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="font-mono-tech ml-2 text-[10px] uppercase tracking-[0.2em] text-[#C4B5FD]">
                RESOLVEX // MONOREPO WORKSPACE
              </span>
            </div>
            <span className="font-mono-tech rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-[#C4B5FD]">
              WEB + MOBILE + FIREBASE
            </span>
          </div>

          <div className="mt-4 grid flex-1 gap-3 sm:grid-cols-12">
            {/* Workspace hierarchy panel */}
            <div className="flex flex-col justify-between rounded-xl border border-[#8B5CF6]/20 bg-[#11111D] p-3.5 sm:col-span-5">
              <div>
                <p className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#A78BFA]">
                  Data Hierarchy
                </p>
                <div className="mt-3 space-y-2">
                  {[
                    { icon: Building2, label: "Society → Tower → Flat" },
                    { icon: Users, label: "Household Boundary" },
                    { icon: ShieldCheck, label: "Firestore Security Rules" },
                    { icon: Smartphone, label: "Expo Resident App" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#161626] px-2.5 py-2 text-[11px] text-[#E4E4E7]"
                    >
                      <row.icon className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]" />
                      <span className="truncate">{row.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="font-mono-tech mt-3 text-[9px] uppercase tracking-wider text-[#A1A1AA]">
                Ajanta Gen-X Demo Seed
              </p>
            </div>

            {/* Admin dashboard modules */}
            <div className="flex flex-col justify-between gap-3 sm:col-span-7">
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { icon: MessageSquare, title: "Complaints", sub: "Escalation timeline" },
                  { icon: BarChart3, title: "Analytics", sub: "Recharts admin view" },
                  { icon: Bell, title: "Functions", sub: "Notification triggers" },
                  { icon: Users, title: "Verifications", sub: "Multi-role approvals" },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-white/10 bg-[#141421] p-3"
                  >
                    <card.icon className="h-4 w-4 text-[#A78BFA]" />
                    <p className="font-display mt-2 text-sm font-semibold text-white">
                      {card.title}
                    </p>
                    <p className="text-[10px] text-[#A1A1AA]">{card.sub}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#141421] p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#C4B5FD]">
                    Packages
                  </span>
                  <span className="font-mono-tech text-[9px] text-[#A1A1AA]">
                    npm workspaces
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["apps/web", "apps/mobile", "packages/types", "packages/ui", "firebase/functions"].map(
                    (pkg) => (
                      <span
                        key={pkg}
                        className="font-mono-tech rounded-md border border-white/10 bg-[#0B0B14] px-2 py-0.5 text-[9px] text-[#D4D4D8]"
                      >
                        {pkg}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="font-mono-tech mt-3 text-[9px] uppercase tracking-[0.18em] text-[#A1A1AA]/70">
            Architectural UI preview · verified against GitHub monorepo
          </div>
        </div>
      );

    case "expensetracker":
      return (
        <div className="relative flex h-full min-h-[300px] w-full flex-col overflow-hidden rounded-2xl border border-[#8B5CF6]/30 bg-[#0A0A14] p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-[#A78BFA]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white">
                EXPENSETRACKER · FLUTTER
              </span>
            </div>
            <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#C4B5FD]">
              FIREBASE + FL_CHART
            </span>
          </div>

          <div className="mt-4 grid flex-1 gap-3 sm:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#12121E] p-3.5 sm:col-span-5">
              <div>
                <p className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A1A1AA]">
                  Spending Distribution
                </p>
                <div className="mt-4 flex items-center justify-center">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[8px] border-[#8B5CF6]/70 border-r-[#C4B5FD] border-b-[#6D28D9]">
                    <PieChart className="h-6 w-6 text-[#C4B5FD]" />
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-1.5">
                {["Dashboard & Budgets", "Multi-Currency Service", "Dark / Light Theme"].map(
                  (label) => (
                    <div key={label} className="flex items-center gap-2 text-[10px] text-[#D4D4D8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                      {label}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2.5 sm:col-span-7">
              <div className="space-y-2">
                {[
                  { icon: Receipt, title: "Expense Entry & Receipt Scan", tag: "Storage" },
                  { icon: FileText, title: "PDF Financial Statement", tag: "pdf / printing" },
                  { icon: FileSpreadsheet, title: "Excel Report Export", tag: "excel / share" },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141421] px-3.5 py-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <row.icon className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                      <span className="truncate text-xs font-medium text-white">{row.title}</span>
                    </div>
                    <span className="font-mono-tech ml-2 shrink-0 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-2 py-0.5 text-[8px] uppercase text-[#C4B5FD]">
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-2.5">
                <p className="font-mono-tech text-[9px] uppercase tracking-wider text-[#C4B5FD]">
                  19 Dart source files · lib/screens, services, theme
                </p>
              </div>
            </div>
          </div>

          <div className="font-mono-tech mt-3 text-[9px] uppercase tracking-[0.18em] text-[#A1A1AA]/70">
            Conceptual preview · verified against ExpenseTracker repository
          </div>
        </div>
      );

    case "collageapp":
    default:
      return (
        <div className="relative flex h-full min-h-[300px] w-full flex-col overflow-hidden rounded-2xl border border-[#C4B5FD]/30 bg-[#0A0A14] p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#C4B5FD]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white">
                COLLAGEAPP · STUDENT PORTAL
              </span>
            </div>
            <span className="font-mono-tech rounded-full border border-[#C4B5FD]/35 bg-[#8B5CF6]/15 px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-[#C4B5FD]">
              FLUTTER PROTOTYPE
            </span>
          </div>

          <div className="mt-4 grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3">
            {[
              { icon: ClipboardCheck, label: "Attendance" },
              { icon: Calendar, label: "Calendar" },
              { icon: BookOpen, label: "Notes & PYQs" },
              { icon: Home, label: "Hostel & Library" },
              { icon: QrCode, label: "Payments & QR" },
              { icon: GraduationCap, label: "Results & Leave" },
            ].map((mod) => (
              <div
                key={mod.label}
                className="flex flex-col justify-between rounded-xl border border-[#8B5CF6]/20 bg-gradient-to-br from-[#161627] to-[#0F0F1B] p-3"
              >
                <mod.icon className="h-4 w-4 text-[#A78BFA]" />
                <p className="font-display mt-3 text-xs font-semibold text-white">{mod.label}</p>
                <span className="font-mono-tech mt-0.5 text-[8px] uppercase text-[#A1A1AA]">
                  Flutter Screen
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#141421] px-3.5 py-2.5">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C4B5FD]">
              Firebase Auth · Firestore · Google Maps
            </span>
            <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A1A1AA]">
              19 Dart files
            </span>
          </div>
          <div className="font-mono-tech mt-2.5 text-[9px] uppercase tracking-[0.18em] text-[#A1A1AA]/70">
            Conceptual screen map · verified against CollageApp repository
          </div>
        </div>
      );
  }
}
