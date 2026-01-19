"use client";

import { useState } from "react";
import { useGameStore } from "@/game/state/gameStore";
import { Panel } from "@/components/ui/Panel";
import { PixelButton } from "@/components/ui/PixelButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ShipComponents } from "@/game/state/types";

const COMPONENT_LABELS: Record<keyof ShipComponents, string> = {
  hullIntegrity: "Hull",
  engineIntegrity: "Engine",
  lifeSupportIntegrity: "Life Support",
  fuel: "Fuel Tank",
};

export function ComponentPanel() {
  const { components, credits, repair, refuel } = useGameStore();
  const [message, setMessage] = useState<string | null>(null);

  const handleRepair = (component: keyof ShipComponents) => {
    const amount = 25;
    const success = component === "fuel" ? refuel(amount) : repair(component, amount);

    if (success) {
      setMessage(`${COMPONENT_LABELS[component]} repaired`);
    } else {
      setMessage("Insufficient credits");
    }

    setTimeout(() => setMessage(null), 2000);
  };

  const getRepairCost = (component: keyof ShipComponents) => {
    if (component === "fuel") return 25 * 5; // Estimate
    return 25 * 5;
  };

  return (
    <Panel title="Maintenance" className="flex flex-col gap-2">
      {(Object.keys(components) as Array<keyof ShipComponents>).map((key) => (
        <div key={key} className="flex items-center gap-2">
          <div className="flex-1">
            <ProgressBar
              label={COMPONENT_LABELS[key]}
              value={components[key]}
              size="sm"
            />
          </div>
          <PixelButton
            size="sm"
            variant="secondary"
            disabled={components[key] >= 100 || credits < getRepairCost(key)}
            onClick={() => handleRepair(key)}
          >
            {key === "fuel" ? "Refuel" : "Repair"}
          </PixelButton>
        </div>
      ))}

      {message && (
        <div className="font-terminal text-sm text-center pt-2 text-phosphor animate-pulse">
          {message}
        </div>
      )}

      <div className="text-2xs font-pixel text-phosphor-dim pt-2 border-t border-phosphor-dim">
        Repair: 125 CR / 25%
      </div>
    </Panel>
  );
}
