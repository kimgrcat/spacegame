"use client";

import { useRef } from "react";
import { useGameStore } from "@/game/state/gameStore";
import { useStarField } from "@/components/canvas/useStarField";
import { getLocation } from "@/game/data/locations";
import { formatTime } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function Viewport() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { currentLocation, travel } = useGameStore();
  const location = getLocation(currentLocation);
  const destination = travel.destination ? getLocation(travel.destination) : null;

  useStarField(canvasRef, travel.isTraveling);

  const getEta = () => {
    if (!travel.endTime) return 0;
    return Math.max(0, (travel.endTime - Date.now()) / 1000);
  };

  return (
    <div className="relative w-full h-full min-h-[300px] crt-screen">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Location info overlay */}
      {!travel.isTraveling && location && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="font-pixel text-sm glow">{location.name}</div>
          <div className="font-terminal text-base text-phosphor-dim mt-1">
            {location.description}
          </div>
        </div>
      )}

      {/* Travel overlay */}
      {travel.isTraveling && destination && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
          <div className="font-pixel text-xs text-phosphor-dim mb-2">TRAVELING TO</div>
          <div className="font-pixel text-sm glow mb-4">{destination.name}</div>

          <div className="w-48">
            <ProgressBar value={travel.progress * 100} size="md" />
          </div>

          <div className="font-terminal text-2xl mt-4 glow">{formatTime(getEta())}</div>
          <div className="font-pixel text-2xs text-phosphor-dim mt-1">ETA</div>
        </div>
      )}

      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none bg-scanlines opacity-30" />
    </div>
  );
}
