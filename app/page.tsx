"use client";

import Link from "next/link";
import { PixelButton } from "@/components/ui/PixelButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-crt-black flex flex-col items-center justify-center p-8">
      <div className="crt-screen p-12 max-w-2xl w-full text-center">
        <h1 className="font-pixel text-2xl mb-4 glow-strong">SPACE TRADER</h1>
        <div className="font-terminal text-xl text-phosphor-dim mb-8">
          A Retro Space Trading Simulation
        </div>

        <div className="space-y-4 mb-12">
          <p className="font-terminal text-lg">
            Navigate the solar system. Trade commodities.
          </p>
          <p className="font-terminal text-lg">
            Maintain your ship. Make your fortune.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Link href="/game">
            <PixelButton size="lg">New Game</PixelButton>
          </Link>

          <div className="font-terminal text-sm text-phosphor-dim mt-8">
            <p>Controls:</p>
            <p className="mt-2">Use the star map to navigate between locations.</p>
            <p>Buy low, sell high at the trading terminal.</p>
            <p>Keep your ship maintained and fueled.</p>
          </div>
        </div>

        <div className="mt-12 font-pixel text-2xs text-phosphor-dim">
          v0.1.0 MVP
        </div>
      </div>
    </main>
  );
}
