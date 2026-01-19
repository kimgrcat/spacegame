import { Location } from "@/game/state/types";

export const LOCATIONS: Location[] = [
  {
    id: "sol-station",
    name: "Sol Station",
    description: "Central hub of the solar system. Balanced prices and good selection.",
    x: 0.5,
    y: 0.5,
    type: "station",
    priceModifiers: {
      fuel: 1.0,
      ore: 1.0,
      "tech-parts": 1.0,
      food: 1.0,
      water: 1.0,
      "luxury-goods": 1.0,
    },
  },
  {
    id: "luna-outpost",
    name: "Luna Outpost",
    description: "Moon base with abundant mineral deposits. Great prices on ore.",
    x: 0.55,
    y: 0.45,
    type: "outpost",
    priceModifiers: {
      fuel: 1.1,
      ore: 0.6,
      "tech-parts": 1.2,
      food: 1.3,
      water: 0.8,
      "luxury-goods": 1.4,
    },
  },
  {
    id: "mars-port",
    name: "Mars Port",
    description: "Major planetary spaceport. Tech manufacturing hub.",
    x: 0.7,
    y: 0.3,
    type: "planet",
    priceModifiers: {
      fuel: 1.2,
      ore: 1.1,
      "tech-parts": 0.7,
      food: 1.2,
      water: 1.4,
      "luxury-goods": 0.9,
    },
  },
  {
    id: "asteroid-belt-depot",
    name: "Asteroid Belt Depot",
    description: "Mining station in the asteroid belt. Raw materials galore.",
    x: 0.85,
    y: 0.5,
    type: "depot",
    priceModifiers: {
      fuel: 1.3,
      ore: 0.4,
      "tech-parts": 1.5,
      food: 1.6,
      water: 1.5,
      "luxury-goods": 2.0,
    },
  },
  {
    id: "titan-refinery",
    name: "Titan Refinery",
    description: "Gas giant moon facility. Cheapest fuel in the system.",
    x: 0.2,
    y: 0.7,
    type: "refinery",
    priceModifiers: {
      fuel: 0.4,
      ore: 1.3,
      "tech-parts": 1.4,
      food: 1.5,
      water: 0.7,
      "luxury-goods": 1.8,
    },
  },
];

export function getLocation(id: string): Location | undefined {
  return LOCATIONS.find((loc) => loc.id === id);
}

export function getDistance(from: string, to: string): number {
  const fromLoc = getLocation(from);
  const toLoc = getLocation(to);

  if (!fromLoc || !toLoc) return 0;

  const dx = toLoc.x - fromLoc.x;
  const dy = toLoc.y - fromLoc.y;

  return Math.sqrt(dx * dx + dy * dy);
}

export function getTravelTime(from: string, to: string, engineIntegrity: number): number {
  const distance = getDistance(from, to);
  const baseTime = distance * 30; // 30 seconds per unit distance
  const engineModifier = 0.5 + (engineIntegrity / 100) * 0.5; // 50-100% speed based on engine

  return baseTime / engineModifier;
}

export function getFuelCost(from: string, to: string): number {
  const distance = getDistance(from, to);
  return Math.ceil(distance * 20); // 20 fuel per unit distance
}
