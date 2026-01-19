"use client";

import { useRef, useEffect, useCallback } from "react";
import { useGameStore } from "@/game/state/gameStore";
import { LOCATIONS, getFuelCost, getTravelTime } from "@/game/data/locations";
import { Panel } from "@/components/ui/Panel";
import { PixelButton } from "@/components/ui/PixelButton";
import { formatTime } from "@/lib/utils";

export function StarMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    currentLocation,
    travel,
    components,
    startTravel,
  } = useGameStore();

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 30;

    // Clear
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = "#004d14";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const x = padding + (i / 4) * (width - padding * 2);
      const y = padding + (i / 4) * (height - padding * 2);

      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw travel line if traveling
    if (travel.isTraveling && travel.destination) {
      const from = LOCATIONS.find((l) => l.id === currentLocation);
      const to = LOCATIONS.find((l) => l.id === travel.destination);

      if (from && to) {
        const fromX = padding + from.x * (width - padding * 2);
        const fromY = padding + from.y * (height - padding * 2);
        const toX = padding + to.x * (width - padding * 2);
        const toY = padding + to.y * (height - padding * 2);

        // Draw dashed line
        ctx.strokeStyle = "#00ff41";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(toX, toY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw ship position
        const shipX = fromX + (toX - fromX) * travel.progress;
        const shipY = fromY + (toY - fromY) * travel.progress;

        ctx.fillStyle = "#00ff41";
        ctx.beginPath();
        ctx.arc(shipX, shipY, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = "#00ff41";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Draw locations
    LOCATIONS.forEach((loc) => {
      const x = padding + loc.x * (width - padding * 2);
      const y = padding + loc.y * (height - padding * 2);

      const isCurrent = loc.id === currentLocation;
      const isDestination = loc.id === travel.destination;

      // Location marker
      ctx.fillStyle = isCurrent ? "#00ff41" : isDestination ? "#ffb000" : "#004d14";

      if (isCurrent && !travel.isTraveling) {
        // Pulsing effect for current location
        ctx.shadowColor = "#00ff41";
        ctx.shadowBlur = 10;
      }

      ctx.beginPath();
      ctx.arc(x, y, isCurrent ? 8 : 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Location name
      ctx.fillStyle = isCurrent ? "#00ff41" : "#004d14";
      ctx.font = "8px 'Press Start 2P'";
      ctx.textAlign = "center";
      ctx.fillText(loc.name.toUpperCase(), x, y + 18);
    });
  }, [currentLocation, travel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      draw();
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    return () => resizeObserver.disconnect();
  }, [draw]);

  useEffect(() => {
    const interval = setInterval(draw, 100);
    return () => clearInterval(interval);
  }, [draw]);

  const handleLocationClick = (locationId: string) => {
    if (travel.isTraveling || locationId === currentLocation) return;
    startTravel(locationId);
  };

  const canTravelTo = (locationId: string) => {
    if (travel.isTraveling || locationId === currentLocation) return false;
    const fuelCost = getFuelCost(currentLocation, locationId);
    return components.fuel >= fuelCost;
  };

  return (
    <Panel title="Star Map" className="flex flex-col gap-2">
      <div className="relative aspect-square border border-phosphor-dim">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      {!travel.isTraveling && (
        <div className="flex flex-col gap-1 max-h-40 overflow-y-auto">
          {LOCATIONS.filter((loc) => loc.id !== currentLocation).map((loc) => {
            const fuelCost = getFuelCost(currentLocation, loc.id);
            const travelTime = getTravelTime(currentLocation, loc.id, components.engineIntegrity);
            const canGo = canTravelTo(loc.id);

            return (
              <div
                key={loc.id}
                className="flex items-center justify-between py-1 border-b border-phosphor-dim/30"
              >
                <div className="flex flex-col">
                  <span className="font-terminal text-sm">{loc.name}</span>
                  <span className="font-terminal text-xs text-phosphor-dim">
                    Fuel: {fuelCost} | ETA: {formatTime(travelTime)}
                  </span>
                </div>
                <PixelButton
                  size="sm"
                  variant="secondary"
                  disabled={!canGo}
                  onClick={() => handleLocationClick(loc.id)}
                >
                  Go
                </PixelButton>
              </div>
            );
          })}
        </div>
      )}

      {travel.isTraveling && (
        <div className="font-terminal text-sm text-center text-phosphor-dim">
          In transit...
        </div>
      )}
    </Panel>
  );
}
