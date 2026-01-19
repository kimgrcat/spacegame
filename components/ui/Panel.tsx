"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Panel({ title, children, className }: PanelProps) {
  return (
    <div className={cn("bg-black/50 border-2 border-phosphor-dim p-2", className)}>
      {title && (
        <div className="font-pixel text-2xs text-phosphor uppercase pb-1 mb-2 border-b border-phosphor-dim">
          {title}
        </div>
      )}
      {children}
    </div>
  );
}
