import { Commodity } from "@/game/state/types";

export const COMMODITIES: Commodity[] = [
  {
    id: "fuel",
    name: "Fuel",
    basePrice: 50,
    volatility: 0.1,
    description: "Starship fuel. Essential for travel.",
    unit: "units",
  },
  {
    id: "ore",
    name: "Ore",
    basePrice: 30,
    volatility: 0.2,
    description: "Raw mineral ore. Used in manufacturing.",
    unit: "tons",
  },
  {
    id: "tech-parts",
    name: "Tech Parts",
    basePrice: 150,
    volatility: 0.15,
    description: "Advanced technology components.",
    unit: "crates",
  },
  {
    id: "food",
    name: "Food",
    basePrice: 40,
    volatility: 0.25,
    description: "Preserved food supplies.",
    unit: "containers",
  },
  {
    id: "water",
    name: "Water",
    basePrice: 25,
    volatility: 0.1,
    description: "Purified water reserves.",
    unit: "tanks",
  },
  {
    id: "luxury-goods",
    name: "Luxury Goods",
    basePrice: 300,
    volatility: 0.3,
    description: "High-value luxury items.",
    unit: "cases",
  },
];

export function getCommodity(id: string): Commodity | undefined {
  return COMMODITIES.find((c) => c.id === id);
}

export function calculatePrice(
  commodityId: string,
  priceModifier: number,
  supplyDemandRatio: number
): number {
  const commodity = getCommodity(commodityId);
  if (!commodity) return 0;

  // Base price adjusted by location modifier
  let price = commodity.basePrice * priceModifier;

  // Adjust based on supply/demand (0.5 = high supply, 1.5 = low supply)
  price *= supplyDemandRatio;

  // Add some randomness based on volatility
  const volatilityRange = commodity.volatility * price;
  const randomAdjustment = (Math.random() - 0.5) * 2 * volatilityRange;
  price += randomAdjustment;

  return Math.round(Math.max(1, price));
}
