"use client";

import { create } from "zustand";
import { GameStore, MarketPrice, ShipComponents, CargoItem } from "./types";
import { LOCATIONS, getLocation, getTravelTime, getFuelCost } from "@/game/data/locations";
import { COMMODITIES, calculatePrice } from "@/game/data/commodities";

const INITIAL_STATE = {
  isInitialized: false,
  credits: 1000,
  currentLocation: "sol-station",
  cargo: [] as CargoItem[],
  cargoCapacity: 100,
  components: {
    hullIntegrity: 100,
    engineIntegrity: 100,
    lifeSupportIntegrity: 100,
    fuel: 100,
  },
  travel: {
    isTraveling: false,
    destination: null,
    startTime: null,
    endTime: null,
    progress: 0,
  },
  marketPrices: {} as Record<string, MarketPrice[]>,
  stats: {
    totalDistance: 0,
    totalTrades: 0,
    totalProfit: 0,
  },
  lastUpdate: Date.now(),
};

function generateMarketPrices(locationId: string): MarketPrice[] {
  const location = getLocation(locationId);
  if (!location) return [];

  return COMMODITIES.map((commodity) => {
    const modifier = location.priceModifiers[commodity.id] || 1;
    const supply = Math.floor(Math.random() * 50) + 25;
    const demand = Math.floor(Math.random() * 50) + 25;
    const ratio = 0.5 + (100 - supply + demand) / 200;

    const currentPrice = calculatePrice(commodity.id, modifier, ratio);

    return {
      commodityId: commodity.id,
      basePrice: commodity.basePrice,
      currentPrice,
      supply,
      demand,
      trend: Math.random() > 0.5 ? "up" : Math.random() > 0.5 ? "down" : "stable",
    };
  });
}

function initializeAllMarkets(): Record<string, MarketPrice[]> {
  const markets: Record<string, MarketPrice[]> = {};
  LOCATIONS.forEach((loc) => {
    markets[loc.id] = generateMarketPrices(loc.id);
  });
  return markets;
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...INITIAL_STATE,

  initGame: () => {
    set({
      ...INITIAL_STATE,
      isInitialized: true,
      marketPrices: initializeAllMarkets(),
      lastUpdate: Date.now(),
    });
  },

  loadGame: (state) => {
    set({
      ...get(),
      ...state,
      isInitialized: true,
      lastUpdate: Date.now(),
    });
  },

  startTravel: (destinationId: string) => {
    const state = get();
    if (state.travel.isTraveling) return;

    const fuelCost = getFuelCost(state.currentLocation, destinationId);
    if (state.components.fuel < fuelCost) return;

    const travelTime = getTravelTime(
      state.currentLocation,
      destinationId,
      state.components.engineIntegrity
    );

    const now = Date.now();

    set({
      components: {
        ...state.components,
        fuel: state.components.fuel - fuelCost,
      },
      travel: {
        isTraveling: true,
        destination: destinationId,
        startTime: now,
        endTime: now + travelTime * 1000,
        progress: 0,
      },
    });
  },

  updateTravel: () => {
    const state = get();
    if (!state.travel.isTraveling || !state.travel.endTime || !state.travel.startTime) return;

    const now = Date.now();
    const totalTime = state.travel.endTime - state.travel.startTime;
    const elapsed = now - state.travel.startTime;
    const progress = Math.min(1, elapsed / totalTime);

    if (progress >= 1) {
      get().completeTravel();
    } else {
      set({
        travel: {
          ...state.travel,
          progress,
        },
      });
    }
  },

  completeTravel: () => {
    const state = get();
    if (!state.travel.destination) return;

    const distance =
      Math.sqrt(
        Math.pow(
          (getLocation(state.travel.destination)?.x || 0) -
            (getLocation(state.currentLocation)?.x || 0),
          2
        ) +
          Math.pow(
            (getLocation(state.travel.destination)?.y || 0) -
              (getLocation(state.currentLocation)?.y || 0),
            2
          )
      ) * 100;

    set({
      currentLocation: state.travel.destination,
      travel: {
        isTraveling: false,
        destination: null,
        startTime: null,
        endTime: null,
        progress: 0,
      },
      stats: {
        ...state.stats,
        totalDistance: state.stats.totalDistance + distance,
      },
    });

    // Update market prices at new location
    get().updateMarketPrices();
  },

  cancelTravel: () => {
    set({
      travel: {
        isTraveling: false,
        destination: null,
        startTime: null,
        endTime: null,
        progress: 0,
      },
    });
  },

  buyCommodity: (commodityId: string, quantity: number) => {
    const state = get();
    const prices = state.marketPrices[state.currentLocation];
    if (!prices) return false;

    const priceInfo = prices.find((p) => p.commodityId === commodityId);
    if (!priceInfo) return false;

    const totalCost = priceInfo.currentPrice * quantity;
    if (state.credits < totalCost) return false;

    const currentCargoUsed = get().getTotalCargoUsed();
    if (currentCargoUsed + quantity > state.cargoCapacity) return false;

    // Find existing cargo item or create new one
    const existingIndex = state.cargo.findIndex((c) => c.commodityId === commodityId);
    let newCargo: CargoItem[];

    if (existingIndex >= 0) {
      const existing = state.cargo[existingIndex];
      const totalQty = existing.quantity + quantity;
      const avgPrice =
        (existing.purchasePrice * existing.quantity + priceInfo.currentPrice * quantity) /
        totalQty;

      newCargo = [...state.cargo];
      newCargo[existingIndex] = {
        ...existing,
        quantity: totalQty,
        purchasePrice: Math.round(avgPrice),
      };
    } else {
      newCargo = [
        ...state.cargo,
        {
          commodityId,
          quantity,
          purchasePrice: priceInfo.currentPrice,
        },
      ];
    }

    // Update market supply
    const newPrices = prices.map((p) =>
      p.commodityId === commodityId
        ? { ...p, supply: Math.max(0, p.supply - quantity) }
        : p
    );

    set({
      credits: state.credits - totalCost,
      cargo: newCargo,
      marketPrices: {
        ...state.marketPrices,
        [state.currentLocation]: newPrices,
      },
      stats: {
        ...state.stats,
        totalTrades: state.stats.totalTrades + 1,
      },
    });

    return true;
  },

  sellCommodity: (commodityId: string, quantity: number) => {
    const state = get();
    const cargoItem = state.cargo.find((c) => c.commodityId === commodityId);
    if (!cargoItem || cargoItem.quantity < quantity) return false;

    const prices = state.marketPrices[state.currentLocation];
    if (!prices) return false;

    const priceInfo = prices.find((p) => p.commodityId === commodityId);
    if (!priceInfo) return false;

    const totalRevenue = priceInfo.currentPrice * quantity;
    const profit = totalRevenue - cargoItem.purchasePrice * quantity;

    // Update cargo
    let newCargo: CargoItem[];
    if (cargoItem.quantity === quantity) {
      newCargo = state.cargo.filter((c) => c.commodityId !== commodityId);
    } else {
      newCargo = state.cargo.map((c) =>
        c.commodityId === commodityId ? { ...c, quantity: c.quantity - quantity } : c
      );
    }

    // Update market supply
    const newPrices = prices.map((p) =>
      p.commodityId === commodityId ? { ...p, supply: p.supply + quantity } : p
    );

    set({
      credits: state.credits + totalRevenue,
      cargo: newCargo,
      marketPrices: {
        ...state.marketPrices,
        [state.currentLocation]: newPrices,
      },
      stats: {
        ...state.stats,
        totalTrades: state.stats.totalTrades + 1,
        totalProfit: state.stats.totalProfit + profit,
      },
    });

    return true;
  },

  refuel: (amount: number) => {
    const state = get();
    const prices = state.marketPrices[state.currentLocation];
    if (!prices) return false;

    const fuelPrice = prices.find((p) => p.commodityId === "fuel")?.currentPrice || 50;
    const cost = Math.ceil(amount * (fuelPrice / 10));

    if (state.credits < cost) return false;

    const newFuel = Math.min(100, state.components.fuel + amount);
    const actualAmount = newFuel - state.components.fuel;
    const actualCost = Math.ceil(actualAmount * (fuelPrice / 10));

    set({
      credits: state.credits - actualCost,
      components: {
        ...state.components,
        fuel: newFuel,
      },
    });

    return true;
  },

  repair: (component: keyof ShipComponents, amount: number) => {
    const state = get();
    if (component === "fuel") return get().refuel(amount);

    const cost = amount * 5; // 5 credits per point of repair
    if (state.credits < cost) return false;

    const current = state.components[component];
    const newValue = Math.min(100, current + amount);
    const actualAmount = newValue - current;
    const actualCost = actualAmount * 5;

    set({
      credits: state.credits - actualCost,
      components: {
        ...state.components,
        [component]: newValue,
      },
    });

    return true;
  },

  updateMarketPrices: () => {
    const state = get();
    const newPrices = { ...state.marketPrices };

    // Update current location prices with some fluctuation
    if (newPrices[state.currentLocation]) {
      newPrices[state.currentLocation] = newPrices[state.currentLocation].map((price) => {
        const commodity = COMMODITIES.find((c) => c.id === price.commodityId);
        if (!commodity) return price;

        const fluctuation = (Math.random() - 0.5) * 2 * commodity.volatility * 0.1;
        const newPrice = Math.round(price.currentPrice * (1 + fluctuation));

        return {
          ...price,
          currentPrice: Math.max(1, newPrice),
          trend:
            newPrice > price.currentPrice
              ? "up"
              : newPrice < price.currentPrice
              ? "down"
              : "stable",
        };
      });
    }

    set({ marketPrices: newPrices });
  },

  tick: (deltaTime: number) => {
    const state = get();

    // Update travel progress
    if (state.travel.isTraveling) {
      get().updateTravel();
    }

    // Degrade components slowly during travel
    if (state.travel.isTraveling) {
      const degradation = deltaTime * 0.001; // Very slow degradation
      set({
        components: {
          ...state.components,
          lifeSupportIntegrity: Math.max(0, state.components.lifeSupportIntegrity - degradation),
          engineIntegrity: Math.max(0, state.components.engineIntegrity - degradation * 0.5),
        },
      });
    }

    set({ lastUpdate: Date.now() });
  },

  getCargoQuantity: (commodityId: string) => {
    const state = get();
    const item = state.cargo.find((c) => c.commodityId === commodityId);
    return item?.quantity || 0;
  },

  getTotalCargoUsed: () => {
    const state = get();
    return state.cargo.reduce((sum, item) => sum + item.quantity, 0);
  },

  getAvailableCargoSpace: () => {
    const state = get();
    return state.cargoCapacity - get().getTotalCargoUsed();
  },

  getCurrentMarketPrices: () => {
    const state = get();
    return state.marketPrices[state.currentLocation] || [];
  },
}));
