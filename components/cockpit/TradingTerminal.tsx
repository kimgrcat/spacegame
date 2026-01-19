"use client";

import { useState } from "react";
import { useGameStore } from "@/game/state/gameStore";
import { Panel } from "@/components/ui/Panel";
import { PixelButton } from "@/components/ui/PixelButton";
import { getCommodity } from "@/game/data/commodities";
import { formatCredits } from "@/lib/utils";

export function TradingTerminal() {
  const {
    credits,
    cargo,
    travel,
    buyCommodity,
    sellCommodity,
    getCurrentMarketPrices,
    getCargoQuantity,
    getAvailableCargoSpace,
  } = useGameStore();

  const [message, setMessage] = useState<string | null>(null);
  const [selectedQty, setSelectedQty] = useState(1);

  const prices = getCurrentMarketPrices();
  const availableSpace = getAvailableCargoSpace();

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 2000);
  };

  const handleBuy = (commodityId: string, price: number) => {
    const qty = Math.min(selectedQty, availableSpace, Math.floor(credits / price));
    if (qty <= 0) {
      showMessage("Cannot buy - no space or credits");
      return;
    }
    if (buyCommodity(commodityId, qty)) {
      showMessage(`Bought ${qty} for ${formatCredits(qty * price)} CR`);
    }
  };

  const handleSell = (commodityId: string, price: number) => {
    const owned = getCargoQuantity(commodityId);
    const qty = Math.min(selectedQty, owned);
    if (qty <= 0) {
      showMessage("Nothing to sell");
      return;
    }
    if (sellCommodity(commodityId, qty)) {
      showMessage(`Sold ${qty} for ${formatCredits(qty * price)} CR`);
    }
  };

  if (travel.isTraveling) {
    return (
      <Panel title="Trading Terminal">
        <div className="font-terminal text-lg text-phosphor-dim text-center py-4">
          Trading unavailable during travel
        </div>
      </Panel>
    );
  }

  return (
    <Panel title="Trading Terminal" className="flex flex-col gap-2">
      <div className="flex items-center gap-2 pb-2 border-b border-phosphor-dim">
        <span className="font-pixel text-2xs text-phosphor-dim">QTY:</span>
        {[1, 5, 10, 25].map((qty) => (
          <PixelButton
            key={qty}
            size="sm"
            variant={selectedQty === qty ? "primary" : "secondary"}
            onClick={() => setSelectedQty(qty)}
          >
            {qty}
          </PixelButton>
        ))}
        <span className="ml-auto font-terminal text-sm text-phosphor-dim">
          Space: {availableSpace}
        </span>
      </div>

      <div className="flex flex-col gap-1 max-h-60 overflow-y-auto">
        <div className="grid grid-cols-[1fr_60px_60px_60px_60px] gap-1 font-pixel text-2xs text-phosphor-dim pb-1 border-b border-phosphor-dim sticky top-0 bg-crt-black">
          <span>Item</span>
          <span className="text-right">Price</span>
          <span className="text-center">Own</span>
          <span></span>
          <span></span>
        </div>

        {prices.map((priceInfo) => {
          const commodity = getCommodity(priceInfo.commodityId);
          if (!commodity) return null;

          const owned = getCargoQuantity(priceInfo.commodityId);
          const cargoItem = cargo.find((c) => c.commodityId === priceInfo.commodityId);
          const avgCost = cargoItem?.purchasePrice || 0;

          return (
            <div
              key={priceInfo.commodityId}
              className="grid grid-cols-[1fr_60px_60px_60px_60px] gap-1 items-center py-1 border-b border-phosphor-dim/30 hover:bg-phosphor/5"
            >
              <div className="flex flex-col">
                <span className="font-terminal text-base">{commodity.name}</span>
                {owned > 0 && avgCost > 0 && (
                  <span className="font-terminal text-xs text-phosphor-dim">
                    Avg: {avgCost} CR
                  </span>
                )}
              </div>
              <div className="font-terminal text-base text-right">
                <span
                  className={
                    priceInfo.trend === "up"
                      ? "text-red-400"
                      : priceInfo.trend === "down"
                      ? "text-green-400"
                      : ""
                  }
                >
                  {priceInfo.currentPrice}
                </span>
              </div>
              <span className="font-terminal text-base text-center text-phosphor-dim">
                {owned}
              </span>
              <PixelButton
                size="sm"
                variant="secondary"
                disabled={credits < priceInfo.currentPrice || availableSpace < 1}
                onClick={() => handleBuy(priceInfo.commodityId, priceInfo.currentPrice)}
              >
                Buy
              </PixelButton>
              <PixelButton
                size="sm"
                variant="secondary"
                disabled={owned < 1}
                onClick={() => handleSell(priceInfo.commodityId, priceInfo.currentPrice)}
              >
                Sell
              </PixelButton>
            </div>
          );
        })}
      </div>

      {message && (
        <div className="font-terminal text-sm text-center pt-2 text-phosphor animate-pulse">
          {message}
        </div>
      )}
    </Panel>
  );
}
