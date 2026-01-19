"use client";

import { cn } from "@/lib/utils";

interface TerminalProps {
  lines: string[];
  className?: string;
  maxLines?: number;
  showCursor?: boolean;
}

export function Terminal({ lines, className, maxLines = 10, showCursor = true }: TerminalProps) {
  const displayLines = lines.slice(-maxLines);

  return (
    <div
      className={cn(
        "font-terminal text-lg bg-crt-black p-3 border border-phosphor-dim overflow-hidden",
        className
      )}
    >
      <div className="space-y-0.5">
        {displayLines.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap">
            <span className="text-phosphor-dim mr-2">&gt;</span>
            <span>{line}</span>
          </div>
        ))}
        {showCursor && (
          <div>
            <span className="text-phosphor-dim mr-2">&gt;</span>
            <span className="inline-block w-2.5 h-4 bg-phosphor animate-blink" />
          </div>
        )}
      </div>
    </div>
  );
}
