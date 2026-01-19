"use client";

import { useGameStore } from "@/game/state/gameStore";
import { Panel } from "@/components/ui/Panel";
import { DigitalDisplay } from "@/components/ui/DigitalDisplay";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatCredits } from "@/lib/utils";
import { getLocation } from "@/game/data/locations";

export function StatusPanel() {
  const { credits, currentLocation, components, cargoCapacity } = useGameStore();
  const totalCargo = useGameStore((s) => s.getTotalCargoUsed());
  const location = getLocation(currentLocation);

  return (
    <Panel title="Ship Status" className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <DigitalDisplay
          label="Credits"
          value={`${formatCredits(credits)} CR`}
          size="md"
          glowing
        />
        <DigitalDisplay
          label="Location"
          value={location?.name || "Unknown"}
          size="sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <ProgressBar
          label="Hull"
          value={components.hullIntegrity}
          showValue
          size="sm"
        />
        <ProgressBar
          label="Engine"
          value={components.engineIntegrity}
          showValue
          size="sm"
        />
        <ProgressBar
          label="Life Sup."
          value={components.lifeSupportIntegrity}
          showValue
          size="sm"
        />
        <ProgressBar
          label="Fuel"
          value={components.fuel}
          showValue
          size="sm"
        />
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-phosphor-dim">
        <span className="font-pixel text-2xs text-phosphor-dim">CARGO</span>
        <span className="font-terminal text-lg">
          {totalCargo} / {cargoCapacity}
        </span>
      </div>
    </Panel>
  );
}
