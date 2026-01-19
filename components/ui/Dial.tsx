"use client";

import { cn } from "@/lib/utils";

interface DialProps {
  value: number;
  max?: number;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Dial({ value, max = 100, label, size = "md", className }: DialProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const angle = -135 + (percentage / 100) * 270; // -135 to 135 degrees

  const sizes = {
    sm: { container: "w-16 h-16", needle: "h-6", label: "text-2xs" },
    md: { container: "w-20 h-20", needle: "h-8", label: "text-xs" },
    lg: { container: "w-24 h-24", needle: "h-10", label: "text-xs" },
  };

  const getColor = () => {
    if (percentage <= 20) return "bg-red-500";
    if (percentage <= 40) return "bg-amber-500";
    return "bg-phosphor";
  };

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div
        className={cn(
          "relative rounded-full border-2 border-phosphor-dim",
          "bg-gradient-radial from-crt-dark to-crt-black",
          sizes[size].container
        )}
      >
        {/* Tick marks */}
        {[0, 45, 90, 135, 180, 225, 270].map((deg) => (
          <div
            key={deg}
            className="absolute w-0.5 h-2 bg-phosphor-dim"
            style={{
              left: "50%",
              top: "4px",
              transformOrigin: "center calc(50% - 4px + 40px / 2)",
              transform: `translateX(-50%) rotate(${deg - 135}deg)`,
            }}
          />
        ))}

        {/* Needle */}
        <div
          className={cn(
            "absolute left-1/2 bottom-1/2 w-0.5 origin-bottom transition-transform duration-300",
            sizes[size].needle,
            getColor()
          )}
          style={{
            transform: `translateX(-50%) rotate(${angle}deg)`,
            boxShadow: "0 0 4px currentColor",
          }}
        />

        {/* Center dot */}
        <div className="absolute left-1/2 top-1/2 w-2 h-2 bg-phosphor rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>

      {label && (
        <span className={cn("font-pixel text-phosphor-dim uppercase", sizes[size].label)}>
          {label}
        </span>
      )}
    </div>
  );
}
