"use client";

import { cn } from "@/lib/utils";

interface DigitalDisplayProps {
  value: string | number;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  glowing?: boolean;
}

export function DigitalDisplay({
  value,
  label,
  size = "md",
  className,
  glowing = false,
}: DigitalDisplayProps) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className={cn("flex flex-col", className)}>
      {label && (
        <span className="font-pixel text-2xs text-phosphor-dim uppercase mb-1">{label}</span>
      )}
      <div
        className={cn(
          "font-terminal tracking-wider bg-phosphor-dark px-2 py-1 border border-phosphor-dim",
          sizes[size],
          glowing && "glow"
        )}
      >
        {value}
      </div>
    </div>
  );
}
