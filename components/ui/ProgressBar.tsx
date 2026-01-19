"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  size = "md",
  className,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const getStatusColor = () => {
    if (percentage <= 20) return "bg-red-500 animate-pulse";
    if (percentage <= 40) return "bg-amber-500";
    return "bg-phosphor";
  };

  const sizes = {
    sm: "h-2",
    md: "h-3",
    lg: "h-4",
  };

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center">
          {label && <span className="font-pixel text-2xs text-phosphor-dim uppercase">{label}</span>}
          {showValue && (
            <span className="font-terminal text-sm text-phosphor">{Math.round(value)}%</span>
          )}
        </div>
      )}
      <div className={cn("bg-phosphor-dark border border-phosphor-dim overflow-hidden", sizes[size])}>
        <div
          className={cn("h-full transition-all duration-300", getStatusColor())}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
