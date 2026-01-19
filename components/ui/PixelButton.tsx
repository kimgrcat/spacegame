"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
}

export const PixelButton = forwardRef<HTMLButtonElement, PixelButtonProps>(
  ({ className, variant = "primary", size = "md", children, disabled, ...props }, ref) => {
    const baseStyles =
      "font-pixel uppercase transition-all duration-100 border-2 cursor-pointer no-select";

    const variants = {
      primary: "border-phosphor text-phosphor hover:bg-phosphor hover:text-crt-black",
      secondary: "border-phosphor-dim text-phosphor-dim hover:border-phosphor hover:text-phosphor",
      danger: "border-red-500 text-red-500 hover:bg-red-500 hover:text-crt-black",
    };

    const sizes = {
      sm: "text-2xs px-2 py-1",
      md: "text-xs px-4 py-2",
      lg: "text-sm px-6 py-3",
    };

    const disabledStyles = "opacity-50 cursor-not-allowed hover:bg-transparent hover:text-current";

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          disabled && disabledStyles,
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

PixelButton.displayName = "PixelButton";
