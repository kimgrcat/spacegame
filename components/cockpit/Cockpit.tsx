"use client";

import { useEffect, useRef } from "react";
import { useGameStore } from "@/game/state/gameStore";
import { Viewport } from "./Viewport";
import { StarMap } from "./StarMap";
import { StatusPanel } from "./StatusPanel";
import { TradingTerminal } from "./TradingTerminal";
import { ComponentPanel } from "./ComponentPanel";
import styles from "@/styles/cockpit.module.css";

export function Cockpit() {
  const { isInitialized, initGame, tick, updateTravel } = useGameStore();
  const lastTimeRef = useRef(Date.now());

  useEffect(() => {
    if (!isInitialized) {
      initGame();
    }
  }, [isInitialized, initGame]);

  useEffect(() => {
    const gameLoop = () => {
      const now = Date.now();
      const deltaTime = now - lastTimeRef.current;
      lastTimeRef.current = now;

      tick(deltaTime);
      updateTravel();
    };

    const interval = setInterval(gameLoop, 100);
    return () => clearInterval(interval);
  }, [tick, updateTravel]);

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="font-pixel text-lg animate-pulse">INITIALIZING SYSTEMS...</div>
      </div>
    );
  }

  return (
    <div className={styles.cockpit}>
      <div className={styles.mainView}>
        <div className={styles.viewport}>
          <Viewport />
        </div>
        <TradingTerminal />
      </div>

      <div className={styles.sidePanel}>
        <StatusPanel />
        <StarMap />
        <ComponentPanel />
      </div>
    </div>
  );
}
