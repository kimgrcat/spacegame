"use client";

import { useRef, useEffect, useCallback } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  brightness: number;
  speed: number;
}

export function useStarField(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  isTraveling: boolean
) {
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number>(0);

  const initStars = useCallback((width: number, height: number) => {
    const stars: Star[] = [];
    const numStars = Math.floor((width * height) / 2000);

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        brightness: Math.random() * 0.5 + 0.5,
        speed: Math.random() * 2 + 1,
      });
    }

    starsRef.current = stars;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);

    // Draw stars
    starsRef.current.forEach((star) => {
      ctx.beginPath();

      if (isTraveling) {
        // Draw star trails when traveling
        ctx.strokeStyle = `rgba(0, 255, 65, ${star.brightness * 0.7})`;
        ctx.lineWidth = star.size;
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x, star.y + star.speed * 10);
        ctx.stroke();
      } else {
        // Draw static stars
        ctx.fillStyle = `rgba(0, 255, 65, ${star.brightness})`;
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Update star positions if traveling
    if (isTraveling) {
      starsRef.current.forEach((star) => {
        star.y += star.speed * 3;
        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
        }
      });
    }

    animationRef.current = requestAnimationFrame(draw);
  }, [canvasRef, isTraveling]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width;
        canvas.height = height;
        initStars(width, height);
      }
    });

    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [canvasRef, initStars]);

  useEffect(() => {
    draw();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [draw]);
}
