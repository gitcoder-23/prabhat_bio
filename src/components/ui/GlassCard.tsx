import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`glass-surface glossy-sheen rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 dark:hover:border-indigo-400/40 ${className}`}
    >
      {children}
    </div>
  );
}
