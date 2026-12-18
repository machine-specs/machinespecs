import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cpcb-iv" | "cpcb-ii" | "active" | "discontinued" | "phase" | "rating" | "outline" | "ghost";
  className?: string;
}

export function Badge({ children, variant = "outline", className = "" }: BadgeProps) {
  let styles = "inline-flex items-center px-2 py-0.5 text-xs font-semibold tracking-wide border ";

  switch (variant) {
    case "cpcb-iv":
      styles += "bg-neutral-900 text-white border-neutral-900 font-mono";
      break;
    case "cpcb-ii":
      styles += "bg-neutral-100 text-neutral-800 border-neutral-400 font-mono";
      break;
    case "active":
      styles += "bg-neutral-100 text-neutral-900 border-neutral-300";
      break;
    case "discontinued":
      styles += "bg-neutral-200 text-neutral-600 border-neutral-300";
      break;
    case "phase":
      styles += "bg-neutral-50 text-neutral-800 border-neutral-300 font-mono";
      break;
    case "rating":
      styles += "bg-neutral-900 text-white border-neutral-900 font-mono";
      break;
    case "outline":
      styles += "bg-white text-neutral-900 border-neutral-300";
      break;
    case "ghost":
      styles += "bg-neutral-100 text-neutral-700 border-transparent";
      break;
  }

  return <span className={`${styles} ${className}`}>{children}</span>;
}
