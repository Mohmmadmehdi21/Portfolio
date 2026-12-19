import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] border border-[#A78BFA]/45 shadow-[0_0_24px_rgba(124,58,237,0.32)] hover:shadow-[0_0_32px_rgba(124,58,237,0.5)]",
  secondary:
    "bg-transparent text-white border border-[rgba(139,92,246,0.4)] hover:border-[#A78BFA] hover:bg-[#8B5CF6]/10",
  ghost:
    "bg-transparent text-[#A1A1AA] hover:text-white border border-transparent hover:bg-white/5",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.14em]",
  md: "px-6 py-3 text-xs tracking-[0.16em]",
  lg: "px-8 py-4 text-xs sm:text-sm tracking-[0.16em]",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "font-mono-tech inline-flex items-center justify-center gap-2 rounded-full uppercase font-medium transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080810] disabled:opacity-50 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
